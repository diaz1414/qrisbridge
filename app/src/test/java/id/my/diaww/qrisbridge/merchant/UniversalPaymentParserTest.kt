package id.my.diaww.qrisbridge.merchant

import id.my.diaww.qrisbridge.domain.ObservedNotification
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Test

class UniversalPaymentParserTest {

    @Test
    fun `ignores promo discount and failed notifications`() {
        val promoNotification = ObservedNotification(
            sourcePackage = "com.sample.app",
            sourceApp = "Sample App",
            title = "Promo Spesial Hari Ini!",
            text = "Dapatkan diskon dan cashback hingga 50% pakai voucher kami",
            bigText = "",
            postedAtMillis = 1000L,
        )
        assertNull(UniversalPaymentParser.parse(promoNotification))

        val failedNotification = ObservedNotification(
            sourcePackage = "com.sample.app",
            sourceApp = "Sample App",
            title = "Transaksi Gagal",
            text = "Pembayaran Rp50.000 gagal karena saldo tidak mencukupi atau expired",
            bigText = "",
            postedAtMillis = 1000L,
        )
        assertNull(UniversalPaymentParser.parse(failedNotification))
    }

    @Test
    fun `accurately parses different rupiah nominal formats`() {
        assertEquals(10000L, UniversalPaymentParser.parseAmount("10.000"))
        assertEquals(10123L, UniversalPaymentParser.parseAmount("10.123"))
        assertEquals(50000L, UniversalPaymentParser.parseAmount("50,000"))
        assertEquals(15000L, UniversalPaymentParser.parseAmount("15.000,00"))
        assertEquals(50000L, UniversalPaymentParser.parseAmount("50,000.00"))
        assertEquals(1500000L, UniversalPaymentParser.parseAmount("1.500.000,00"))
        assertEquals(25000L, UniversalPaymentParser.parseAmount("25000"))
    }

    @Test
    fun `extracts amount from text accurately`() {
        assertEquals(10000L, UniversalPaymentParser.extractAmount("Pembayaran QRIS Rp10.000 diterima"))
        assertEquals(10123L, UniversalPaymentParser.extractAmount("Uang masuk Rp 10.123 dari customer"))
        assertEquals(50000L, UniversalPaymentParser.extractAmount("Transfer masuk IDR 50,000 berhasil"))
        assertEquals(15000L, UniversalPaymentParser.extractAmount("Pembayaran diterima sebesar Rp15.000,00"))
    }

    @Test
    fun `parses valid notification into QrisPaymentEvent`() {
        val notification = ObservedNotification(
            sourcePackage = "com.bca",
            sourceApp = "BCA mobile",
            title = "Transaksi Berhasil",
            text = "QRIS diterima sebesar Rp15.000,00 dari Budi Santoso",
            bigText = "Pembayaran QRIS sebesar Rp15.000,00 dari Budi Santoso pada 30/11/2026",
            postedAtMillis = 1700000000000L,
        )

        val event = UniversalPaymentParser.parse(notification)
        assertNotNull(event)
        assertEquals("com.bca", event!!.merchantId)
        assertEquals("BCA mobile", event.notification.sourceApp)
        assertEquals("com.bca", event.notification.sourcePackage)
        assertEquals(15000L, event.payment.amount)
        assertEquals("IDR", event.payment.currency)
        assertEquals("Budi Santoso", event.payment.senderName)
    }
}
