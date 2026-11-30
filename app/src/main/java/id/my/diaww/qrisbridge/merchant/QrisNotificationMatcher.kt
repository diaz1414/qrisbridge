package id.my.diaww.qrisbridge.merchant

import id.my.diaww.qrisbridge.domain.ObservedNotification
import id.my.diaww.qrisbridge.domain.QrisPaymentEvent

class QrisNotificationMatcher {
    fun match(
        notification: ObservedNotification,
        merchants: List<MerchantParser>,
    ): List<QrisPaymentEvent> {
        return merchants
            .filter { merchant -> merchant.canHandle(notification) }
            .mapNotNull { merchant -> merchant.parse(notification) }
    }
}
