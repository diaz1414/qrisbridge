# DIAWW QRIS Bridge

**DIAWW QRIS Bridge** adalah aplikasi Android native (Kotlin + Jetpack Compose) open-source yang memantau notifikasi pembayaran QRIS, e-wallet, dan perbankan, mengekstrak nominal transaksi rupiah secara akurat, lalu mengirimkannya secara *real-time* ke endpoint Webhook backend Anda.

Tanpa biaya bulanan, tanpa perantara pihak ketiga, dan 100% data transaksi tetap berada di bawah kendali Anda sendiri.

[![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?logo=android&logoColor=white)](https://developer.android.com)
[![Application ID](https://img.shields.io/badge/ApplicationId-id.my.diaww.qrisbridge-indigo)](app/build.gradle.kts)
[![Min SDK](https://img.shields.io/badge/Min%20SDK-26-3DDC84)](app/build.gradle.kts)
[![Target SDK](https://img.shields.io/badge/Target%20SDK-36-3DDC84)](app/build.gradle.kts)
[![Kotlin](https://img.shields.io/badge/Kotlin-2.2.20-7F52FF?logo=kotlin&logoColor=white)](https://kotlinlang.org)
[![Jetpack Compose](https://img.shields.io/badge/Jetpack%20Compose-4285F4?logo=jetpackcompose&logoColor=white)](https://developer.android.com/jetpack/compose)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Website](https://img.shields.io/badge/Website-qrisbridge.diaww.my.id-4F46E5)](https://qrisbridge.diaww.my.id)

---

## 🌐 Website & Dokumentasi

Dokumentasi lengkap, panduan integrasi, dan setup webhooks dapat diakses di:
👉 **[https://qrisbridge.diaww.my.id](https://qrisbridge.diaww.my.id)** (atau **[https://diaww.my.id](https://diaww.my.id)**)

---

## ✨ Fitur Utama

- **Universal / Custom App Listener (Fitur Unggulan)**:
  - Pengguna bebas memilih aplikasi apa saja yang terinstal di HP mereka (BCA mobile, Livin by Mandiri, BRImo, Seabank, Shopee, POS, dsb.).
  - Dilengkapi search bar dan pemuatan ikon aplikasi secara asinkron (*smooth 60/120fps tanpa lag*).
  - Otomatis memfilter dan mengabaikan notifikasi promosi/iklan/diskon/gagal (`promo`, `diskon`, `cashback`, `voucher`, `gagal`, `kadaluarsa`, dll.).
  - Ekstraksi nominal Rupiah akurat dengan Regex cerdas yang mendukung format `Rp10.000`, `Rp 10.123`, `IDR 50,000`, hingga pemotongan desimal sen `,00` pada `Rp15.000,00` menjadi integer `Long` bersih.
- **Built-in Merchant Parsers**:
  - DANA Bisnis (`id.dana`)
  - GoPay Merchant (`com.gopay.merchant`)
  - BRI Merchant (`id.co.bri.brispot.merchant`)
  - InterActive QRIS (`com.interactive.interactiveqrcode`)
- **Multi-Webhook Routing**:
  - Dukungan multiple webhook endpoint (misal: Toko A ke server A, Toko B ke server B).
  - Header keamanan `X-Webhook-Secret` untuk validasi keaslian payload di backend Anda.
- **Antrean Lokal & Retry Otomatis (Room + WorkManager)**:
  - Event disimpan di Room database lokal terlebih dahulu.
  - Jika server backend sempat down / offline, Android WorkManager akan melakukan pengiriman ulang (*exponential backoff*).
- **Pintasan Optimasi Baterai**:
  - Tombol aksi cepat *"Ignore Battery Optimization"* di layar utama agar sistem Android tidak mematikan service monitoring di background.
- **Dua Bahasa (Bilingual)**:
  - Bahasa Indonesia dan English (mengikuti sistem atau dipilih manual).

---

## 🚀 Cara Kerja

```
[Notifikasi Pembayaran Masuk]
           │
           ▼
[NotificationListenerService]
           │
           ▼
[Pemeriksaan Filter: Promo/Gagal? ── Ya ──► Abaikan]
           │ Tidak
           ▼
[Universal / Built-in Parser] ──► Ekstraksi Nominal (Long) + Info Pengirim
           │
           ▼
[Simpan ke Room Database (Pending)]
           │
           ▼
[Kirim HTTP POST ke Webhook URL Anda]
     ├── Sukses (2xx) ──► Status: Sent
     └── Gagal / Timeout ──► Status: Failed ──► Antre WorkManager (Auto Retry)
```

---

## 📦 Struktur Payload Webhook (JSON)

Setiap event pembayaran dikirim menggunakan format JSON standar:

```json
{
  "event_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "type": "qris.payment.success",
  "merchant_id": "com.bca",
  "source_package": "com.bca",
  "source_app": "BCA mobile",
  "received_at": "2026-11-30T12:00:00+07:00",
  "notification": {
    "source_package": "com.bca",
    "source_app": "BCA mobile",
    "title": "Transaksi Berhasil",
    "text": "QRIS diterima sebesar Rp15.000,00 dari Budi Santoso",
    "big_text": "Pembayaran QRIS diterima sebesar Rp15.000,00 dari Budi Santoso pada 30/11/2026",
    "received_at": "2026-11-30T12:00:00+07:00"
  },
  "payment": {
    "amount": 15000,
    "currency": "IDR",
    "sender_name": "Budi Santoso",
    "payment_source": "BCA mobile"
  },
  "raw": {
    "source_package": "com.bca",
    "source_app": "BCA mobile",
    "title": "Transaksi Berhasil",
    "text": "QRIS diterima sebesar Rp15.000,00 dari Budi Santoso",
    "big_text": "Pembayaran QRIS diterima sebesar Rp15.000,00 dari Budi Santoso pada 30/11/2026",
    "received_at": "2026-11-30T12:00:00+07:00"
  }
}
```

Header verifikasi opsional jika Anda menyetel *Secret*:
```http
X-Webhook-Secret: your_custom_secret_token
Content-Type: application/json; charset=utf-8
```

---

## 🛠️ Build dari Source Code

### Kebutuhan:
- JDK 17 atau 21
- Android SDK (Platform 36, Build-Tools 36.0.0)

### 1. Build Debug APK:
```bash
./gradlew assembleDebug
```
File APK akan berada di:
`app/build/outputs/apk/debug/app-debug.apk`

### 2. Menjalankan Unit Tests:
```bash
./gradlew test
```

---

## ☕ Dukung Pengembang (Donasi)

Aplikasi **DIAWW QRIS Bridge** ini 100% gratis dan open source. Jika aplikasi ini membantu operasional bisnis atau proyek Anda, Anda bisa memberikan donasi apresiasi untuk pengembang melalui:

- 🇮🇩 **BagiBagi**: [https://bagibagi.co.id/diaww](https://bagibagi.co.id/diaww)
- 🇮🇩 **Saweria**: [https://saweria.co/diaww](https://saweria.co/diaww)
- 🌍 **Ko-fi**: [https://ko-fi.com/diaww](https://ko-fi.com/diaww)

---

## 📜 Lisensi & Atribusi (Credits)

Proyek ini dirilis di bawah lisensi open source **[MIT License](LICENSE)**.

- **Developer / Rebrander**: **DIAWW** ([https://diaww.my.id](https://diaww.my.id))
- **Original Core Foundation**: [QRIS Hook](https://github.com/suriyadi15/qrishook) oleh **Suriyadi** (Lisensi MIT).

### Disclaimer
*DIAWW QRIS Bridge adalah aplikasi independen untuk pemantauan notifikasi yang sah pada perangkat dan endpoint milik pengguna sendiri. Tidak berafiliasi dengan Bank Indonesia, ASPI, maupun penyedia bank/e-wallet pihak ketiga. Seluruh nama merk dan logo bank/merchant adalah milik pemegang hak cipta masing-masing.*
