package id.my.diaww.qrisbridge

import android.content.Context
import androidx.room.migration.Migration
import androidx.room.Room
import androidx.sqlite.db.SupportSQLiteDatabase
import id.my.diaww.qrisbridge.data.AppDatabase
import id.my.diaww.qrisbridge.data.DebugNotificationRepository
import id.my.diaww.qrisbridge.data.EventRepository
import id.my.diaww.qrisbridge.data.SettingsRepository
import id.my.diaww.qrisbridge.issue.MerchantParserRequestClient
import id.my.diaww.qrisbridge.merchant.QrisNotificationMatcher
import id.my.diaww.qrisbridge.update.GitHubUpdateChecker
import id.my.diaww.qrisbridge.webhook.WebhookClient
import id.my.diaww.qrisbridge.webhook.WebhookDeliveryRunner
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob

object AppGraph {
    @Volatile private var instance: Container? = null

    fun get(context: Context): Container {
        return instance ?: synchronized(this) {
            instance ?: Container(context.applicationContext).also { instance = it }
        }
    }

    class Container(context: Context) {
        val database: AppDatabase = Room.databaseBuilder(
            context,
            AppDatabase::class.java,
            "qris_hook.db",
        ).addMigrations(MIGRATION_1_2, MIGRATION_2_3, MIGRATION_3_4, MIGRATION_4_5).build()

        val settingsRepository = SettingsRepository(context)
        val eventRepository = EventRepository(database.eventDao())
        val debugNotificationRepository = DebugNotificationRepository(database.debugNotificationDao())
        val matcher = QrisNotificationMatcher()
        val webhookClient = WebhookClient()
        val webhookDeliveryRunner = WebhookDeliveryRunner(eventRepository, webhookClient)
        val updateChecker = GitHubUpdateChecker()
        val merchantParserRequestClient = MerchantParserRequestClient()
        val applicationScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    }

    private val MIGRATION_1_2 = object : Migration(1, 2) {
        override fun migrate(db: SupportSQLiteDatabase) {
            db.execSQL(
                """
                CREATE TABLE IF NOT EXISTS debug_notification_logs (
                    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
                    sourcePackage TEXT NOT NULL,
                    sourceApp TEXT NOT NULL,
                    title TEXT NOT NULL,
                    text TEXT NOT NULL,
                    bigText TEXT NOT NULL,
                    postedAtMillis INTEGER NOT NULL,
                    capturedAtMillis INTEGER NOT NULL,
                    payloadJson TEXT NOT NULL
                )
                """.trimIndent(),
            )
        }
    }

    private val MIGRATION_2_3 = object : Migration(2, 3) {
        override fun migrate(db: SupportSQLiteDatabase) {
            db.execSQL("ALTER TABLE qris_events ADD COLUMN senderName TEXT")
            db.execSQL("ALTER TABLE qris_events ADD COLUMN paymentSource TEXT")
        }
    }

    private val MIGRATION_3_4 = object : Migration(3, 4) {
        override fun migrate(db: SupportSQLiteDatabase) {
            db.execSQL("ALTER TABLE qris_events ADD COLUMN lastResponseCode INTEGER")
            db.execSQL("ALTER TABLE qris_events ADD COLUMN lastResponseMessage TEXT NOT NULL DEFAULT ''")
            db.execSQL("ALTER TABLE qris_events ADD COLUMN lastResponseBody TEXT NOT NULL DEFAULT ''")
            db.execSQL("ALTER TABLE qris_events ADD COLUMN lastWebhookAttemptAtMillis INTEGER")
        }
    }

    private val MIGRATION_4_5 = object : Migration(4, 5) {
        override fun migrate(db: SupportSQLiteDatabase) {
            db.execSQL("ALTER TABLE qris_events ADD COLUMN lastWebhookUrl TEXT NOT NULL DEFAULT ''")
        }
    }
}
