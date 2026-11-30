package id.my.diaww.qrisbridge.merchant

import id.my.diaww.qrisbridge.domain.ObservedNotification
import id.my.diaww.qrisbridge.domain.QrisPaymentEvent
import id.my.diaww.qrisbridge.domain.QrisPaymentInfo
import id.my.diaww.qrisbridge.domain.QrisPaymentNotification
import java.time.Instant

/**
 * Universal payment parser for any user-selected third-party apps.
 * Filters out promo/discount/failed notifications, extracts Indonesian Rupiah nominals,
 * and formats the event into the standard QrisPaymentEvent model.
 */
object UniversalPaymentParser {

    private val IGNORED_KEYWORDS = listOf(
        "promo", "promosi", "diskon", "discount", "cashback", "cash back",
        "voucher", "kupon", "coupon", "gagal", "failed", "kadaluarsa",
        "expired", "dibatalkan", "batal", "menolak", "tolak", "penolakan",
    )

    private val AMOUNT_PATTERNS = listOf(
        """(?i)\b(?:Rp\.?|IDR)\s*([0-9][0-9.,]*)""".toRegex(),
        """(?i)\b(?:sebesar|nominal)\s+(?:Rp\.?|IDR)?\s*([0-9][0-9.,]*)""".toRegex(),
        """(?i)\b(?:diterima|terima|masuk|berhasil)\s+(?:sebesar\s+)?(?:Rp\.?|IDR)?\s*([0-9][0-9.,]*)""".toRegex(),
        """(?i)\b([0-9]{1,3}(?:[.,][0-9]{3})+(?:[.,][0-9]{2})?)\s*(?:rupiah|idr)?""".toRegex(),
    )

    private val SENDER_PATTERNS = listOf(
        """(?i)\bdari\s+([A-Za-z0-9\s.]+?)(?:(?:\s+sebesar|\s+ke|\s+pada|\s+via|\s+dengan|$|\.|\,))""".toRegex(),
        """(?i)\bfrom\s+([A-Za-z0-9\s.]+?)(?:(?:\s+for|\s+to|\s+via|\s+with|$|\.|\,))""".toRegex(),
    )

    fun isPromoOrFailed(text: String): Boolean {
        val lower = text.lowercase()
        return IGNORED_KEYWORDS.any { keyword ->
            Regex("""(?i)\b${Regex.escape(keyword)}\b""").containsMatchIn(lower) ||
                lower.contains(keyword)
        }
    }

    fun parseAmount(raw: String): Long? {
        var cleaned = raw.trim().trimEnd('.', ',')
        // Check if ends with cents/desimal: ,00 or .00 (e.g. 15.000,00 or 50,000.00)
        if (cleaned.matches(Regex(""".*[.,]\d{2}$"""))) {
            cleaned = cleaned.substring(0, cleaned.length - 3)
        }
        val digitsOnly = cleaned.filter { it.isDigit() }
        val amount = digitsOnly.toLongOrNull()
        return if (amount != null && amount > 0) amount else null
    }

    fun extractAmount(text: String): Long? {
        for (regex in AMOUNT_PATTERNS) {
            val match = regex.find(text) ?: continue
            val raw = match.groupValues.getOrNull(1).orEmpty()
            val amount = parseAmount(raw)
            if (amount != null) return amount
        }
        return null
    }

    fun extractSender(text: String): String? {
        for (regex in SENDER_PATTERNS) {
            val match = regex.find(text) ?: continue
            val sender = match.groupValues.getOrNull(1)?.trim()
            if (!sender.isNullOrBlank() && sender.length < 50) {
                return sender
            }
        }
        return null
    }

    fun parse(notification: ObservedNotification): QrisPaymentEvent? {
        val combinedText = buildString {
            if (notification.title.isNotBlank()) append(notification.title).append(" ")
            if (notification.bigText.isNotBlank()) append(notification.bigText).append(" ")
            if (notification.text.isNotBlank()) append(notification.text)
        }.trim()

        if (combinedText.isBlank()) return null

        // 1. Check if ignored promo or failed notification
        if (isPromoOrFailed(combinedText)) {
            return null
        }

        // 2. Extract amount
        val amount = extractAmount(notification.bigText)
            ?: extractAmount(notification.text)
            ?: extractAmount(notification.title)
            ?: return null

        // 3. Extract sender name if available
        val sender = extractSender(notification.bigText)
            ?: extractSender(notification.text)
            ?: extractSender(notification.title)

        val appLabel = notification.sourceApp.ifBlank { notification.sourcePackage }

        return QrisPaymentEvent(
            merchantId = notification.sourcePackage,
            notification = QrisPaymentNotification(
                sourcePackage = notification.sourcePackage,
                sourceApp = appLabel,
                title = notification.title,
                text = notification.text,
                bigText = notification.bigText,
            ),
            payment = QrisPaymentInfo(
                amount = amount,
                currency = "IDR",
                senderName = sender,
                paymentSource = appLabel,
            ),
            receivedAt = Instant.ofEpochMilli(notification.postedAtMillis),
        )
    }
}
