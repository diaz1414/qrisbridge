package id.my.diaww.qrisbridge.notification

import android.app.Notification
import android.content.Context
import android.content.pm.PackageManager
import android.service.notification.StatusBarNotification
import android.util.Log
import id.my.diaww.qrisbridge.AppGraph
import id.my.diaww.qrisbridge.domain.ObservedNotification
import id.my.diaww.qrisbridge.merchant.MerchantRegistry
import id.my.diaww.qrisbridge.merchant.UniversalPaymentParser
import id.my.diaww.qrisbridge.webhook.WebhookDeliveryResult
import id.my.diaww.qrisbridge.worker.WebhookDeliveryWorker
import kotlinx.coroutines.flow.first

class NotificationProcessor(
    private val context: Context,
    private val packageManager: PackageManager,
) {
    suspend fun process(sbn: StatusBarNotification) {
        runCatching {
            val graph = AppGraph.get(context)
            val settings = graph.settingsRepository.settings.first()

            if (!settings.qrisHookActive) return

            if (settings.debugModeEnabled) {
                if (sbn.packageName in settings.debugWatchedPackages) {
                    graph.debugNotificationRepository.insert(
                        DebugNotificationPayloadBuilder.build(sbn, packageManager),
                    )
                }
                return
            }

            val observed = sbn.toObservedNotification()
            val parsers = MerchantRegistry.selectedParsers(settings.selectedMerchantIds)
            val builtInEvents = graph.matcher.match(observed, parsers)

            val events = if (builtInEvents.isNotEmpty()) {
                builtInEvents
            } else if (sbn.packageName in settings.customWatchedPackages) {
                listOfNotNull(UniversalPaymentParser.parse(observed))
            } else {
                emptyList()
            }
            if (events.isEmpty()) return

            var hasDeliveryFailure = false
            events.forEach { event ->
                val queuedEvent = graph.eventRepository.enqueue(event)
                runCatching {
                    graph.webhookDeliveryRunner.deliver(queuedEvent, settings)
                }.onSuccess { deliveryResult ->
                    if (deliveryResult is WebhookDeliveryResult.Failure) {
                        hasDeliveryFailure = true
                    }
                }.onFailure { error ->
                    hasDeliveryFailure = true
                    Log.e(TAG, "Failed to deliver queued event ${queuedEvent.eventId}", error)
                }
            }

            if (hasDeliveryFailure) {
                WebhookDeliveryWorker.enqueue(context)
            }
        }.onFailure { error ->
            Log.e(TAG, "Failed to process notification from ${sbn.packageName}", error)
        }
    }

    private fun StatusBarNotification.toObservedNotification(): ObservedNotification {
        val extras = notification.extras
        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString().orEmpty()
        val text = extras.getCharSequence(Notification.EXTRA_TEXT)?.toString().orEmpty()
        val bigText = extras.getCharSequence(Notification.EXTRA_BIG_TEXT)?.toString().orEmpty()
        val appName = runCatching {
            val info = packageManager.getApplicationInfo(packageName, 0)
            packageManager.getApplicationLabel(info).toString()
        }.getOrDefault(packageName)

        return ObservedNotification(
            sourcePackage = packageName,
            sourceApp = appName,
            title = title,
            text = text,
            bigText = bigText,
            postedAtMillis = postTime,
        )
    }

    private companion object {
        const val TAG = "QrisNotification"
    }
}
