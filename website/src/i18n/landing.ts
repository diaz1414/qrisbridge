export type Locale = "id" | "en";

export const REPO = "https://github.com/diaz1414/qrisbridge";
export const RELEASES = `${REPO}/releases/latest`;
export const DEVELOPER_WEB = "https://diaww.my.id";
export const BAGIBAGI = "https://bagibagi.co.id/diaww";
export const SAWERIA = "https://saweria.co/diaww";
export const KOFI = "https://ko-fi.com/diaww";
export const SPONSOR = "https://github.com/sponsors/suriyadi15";
export const TRAKTEER = "https://trakteer.id/suriyadi15/tip";
export const QRISNAMIS_WEB = "https://qrisnamis.pages.dev/";
export const QRISNAMIS_REPO = "https://github.com/suriyadi15/qrisnamis";
export const QRISNAMIS_OG = "https://qrisnamis.pages.dev/og.png";

export const merchants = [
  { name: "Custom / Any App (Universal)", pkg: "All Installed Apps" },
  { name: "BRI Merchant", pkg: "id.co.bri.brispot.merchant" },
  { name: "GoPay Merchant", pkg: "com.gopay.merchant" },
  { name: "DANA Bisnis", pkg: "id.dana" },
  { name: "InterActive QRIS", pkg: "com.interactive.interactiveqrcode" },
];

export const payload = `{
  "event_id": "uuid-v4",
  "type": "qris.payment.success",
  "merchant_id": "com.bca",
  "source_app": "BCA mobile",
  "received_at": "2026-11-30T12:00:00+07:00",
  "payment": {
    "amount": 15000,
    "currency": "IDR",
    "sender_name": "Budi Santoso",
    "payment_source": "BCA mobile"
  },
  "notification": {
    "source_package": "com.bca",
    "source_app": "BCA mobile",
    "title": "Transaksi Berhasil",
    "text": "QRIS diterima sebesar Rp15.000,00 dari Budi Santoso",
    "big_text": "Pembayaran QRIS sebesar Rp15.000,00 dari Budi Santoso",
    "received_at": "2026-11-30T12:00:00+07:00"
  },
  "raw": {
    "title": "Transaksi Berhasil",
    "text": "QRIS diterima sebesar Rp15.000,00 dari Budi Santoso"
  }
}`;

const id = {
  lang: "id",
  docsBase: "/docs/",
  home: "/",
  other: { label: "EN", href: "/en/" },
  title: "DIAWW QRIS Bridge — Notifikasi QRIS & Bank Jadi Webhook",
  ogImage: "/og.png",
  ogImageAlt: "DIAWW QRIS Bridge — Ubah notifikasi pembayaran jadi webhook",
  ogLocale: "id_ID",
  description:
    "Aplikasi Android open source untuk menangkap notifikasi pembayaran QRIS, e-wallet, dan bank apa pun lalu mengirimkannya real-time ke webhook backend Anda.",
  nav: { features: "Fitur", how: "Cara kerja", merchants: "Aplikasi", related: "Proyek terkait", docs: "Dokumentasi", support: "Donasi" },
  hero: {
    badge: "Open source · MIT License",
    h1a: "Ubah notifikasi pembayaran",
    h1b: "menjadi webhook real-time.",
    sub: "DIAWW QRIS Bridge memantau notifikasi transaksi QRIS, bank, dan e-wallet di Android Anda, mengekstrak nominal rupiah secara otomatis, dan meneruskannya via webhook aman ke server Anda.",
    download: "Download APK",
    docs: "Baca dokumentasi",
  },
  featuresTitle: "Otomasi pembayaran tanpa perantara",
  features: [
    ["Universal App Listener", "Pilih aplikasi apa saja yang terinstal di HP Anda. Notifikasi berisi nominal akan diparsing dan dikirim otomatis."],
    ["Filter Promo & Iklan", "Secara cerdas membedakan transaksi asli dengan notifikasi promo, cashback, diskon, atau transaksi gagal."],
    ["Ekstraksi Rupiah Presisi", "Regex cerdas yang mendukung beragam format (Rp10.000, Rp 10.123, IDR 50,000, hingga Rp15.000,00) menjadi nominal bersih."],
    ["Webhook Agnostik & Multi-endpoint", "POST JSON ke backend mana pun dengan header X-Webhook-Secret dan pemetaan rute per merchant."],
    ["Antrean & Retry Tangguh", "Event disimpan secara lokal di Room database dan dicoba ulang otomatis oleh WorkManager bila server offline."],
    ["100% Milik & Kontrol Anda", "Tanpa server perantara atau biaya bulanan. Notifikasi langsung dikirim dari perangkat HP Anda ke server Anda."],
  ],
  howTitle: "Cara kerja",
  steps: [
    ["Beri Izin Akses Notifikasi", "Aktifkan izin akses notifikasi agar DIAWW QRIS Bridge dapat membaca transaksi."],
    ["Tentukan Endpoint Webhook", "Masukkan URL server backend Anda dan secret token opsional untuk validasi."],
    ["Pilih Aplikasi yang Dipantau", "Pilih aplikasi merchant bawaan atau aplikasi terinstal apa saja melalui Universal App Listener."],
    ["Terima Webhook Real-time", "Setiap pembayaran masuk akan otomatis diekstrak nominalnya dan dikirim langsung ke server Anda."],
  ],
  payloadTitle: "Payload JSON Standar",
  payloadSub: "Setiap transaksi dikirim dengan struktur data bersih, lengkap dengan nominal terformat dan teks asli notifikasi.",
  merchantsTitle: "Mendukung Aplikasi Apa Saja",
  merchantsSub: "Gunakan Universal App Listener untuk memantau aplikasi bank, POS, atau e-wallet apa pun tanpa batas.",
  requestParser: "Lihat Dokumentasi",
  requestParserHref: "/docs/setup/",
  requestParserHint: "Cukup pilih aplikasi terinstal dari layar utama aplikasi.",
  related: {
    title: "Pasangan Sempurna: qrisnamis",
    sub: "Buat QRIS dinamis dengan nominal unik atau referensi transaksi, lalu pantau pelunasannya secara instan dengan DIAWW QRIS Bridge.",
    body: "Ubah QRIS statis jadi dinamis — tambah nominal, biaya layanan, dan referensi transaksi tanpa ribet.",
    web: "Buka website",
    repo: "Lihat repo",
    imgAlt: "qrisnamis — QRIS statis jadi dinamis",
  },
  screensTitle: "Tampilan aplikasi",
  ctaTitle: "Mulai integrasikan pembayaran otomatis Anda",
  ctaSub: "Download APK DIAWW QRIS Bridge sekarang, atau bangun sendiri dari repositori source code.",
  build: "Lihat source",
  supportTitle: "Dukung Pengembang & Donasi",
  supportSub: "DIAWW QRIS Bridge 100% gratis dan open source. Jika aplikasi ini membantu bisnis Anda, Anda dapat memberikan apresiasi dan donasi kopi untuk pengembang.",
  bagibagi: "Donasi via BagiBagi",
  saweria: "Donasi via Saweria",
  kofi: "Tip on Ko-fi",
  trakteer: "Traktir di Trakteer",
  sponsor: "GitHub Sponsors",
  disclaimer:
    "DIAWW QRIS Bridge dibuat untuk pemantauan notifikasi yang sah pada perangkat dan endpoint milik Anda sendiri. Pengguna bertanggung jawab penuh atas penggunaan perangkat lunak ini.",
  disclaimerMore: "Selengkapnya",
  trademark:
    "Proyek open source independen yang dikembangkan oleh DIAWW, dibangun atas fondasi QRIS Hook berlisensi MIT karya Suriyadi. Tidak berafiliasi dengan Bank Indonesia atau merchant pihak ketiga.",
  privacy: "Kebijakan privasi",
  license: "Lisensi MIT.",
} as const;

const en = {
  lang: "en",
  docsBase: "/en/docs/",
  home: "/en/",
  other: { label: "ID", href: "/" },
  title: "DIAWW QRIS Bridge — Turn Payment Notifications into Webhooks",
  ogImage: "/og-en.png",
  ogImageAlt: "DIAWW QRIS Bridge — Turn payment notifications into webhooks",
  ogLocale: "en_US",
  description:
    "Open source Android app that captures QRIS, e-wallet, and bank payment notifications and delivers them as real-time webhooks to your server.",
  nav: { features: "Features", how: "How it works", merchants: "Apps", related: "Related", docs: "Docs", support: "Donate" },
  hero: {
    badge: "Open source · MIT License",
    h1a: "Turn payment notifications",
    h1b: "into instant webhooks.",
    sub: "DIAWW QRIS Bridge monitors transaction notifications from QRIS, banking, and e-wallet apps on Android, extracts clean IDR amounts, and delivers secure webhooks directly to your backend.",
    download: "Download APK",
    docs: "Read the docs",
  },
  featuresTitle: "Built for payment automation",
  features: [
    ["Universal App Listener", "Pick any installed app on your device. Notifications with payment amounts are parsed and delivered automatically."],
    ["Promo & Ad Filtering", "Intelligently skips marketing, discount, voucher, cashback, and failed transaction notifications."],
    ["Precise Rupiah Extraction", "Smart regex parsing supporting formats like Rp10.000, Rp 10.123, IDR 50,000, and Rp15.000,00 into clean numerical values."],
    ["Multi-Endpoint Webhook", "POST clean JSON to any URL with optional X-Webhook-Secret headers and per-merchant route mappings."],
    ["Offline Queue & Retry", "Events are safely stored in Room database and retried by WorkManager with exponential backoff if your server is unreachable."],
    ["Your Data Stays Yours", "No middleman server or SaaS fees. Notifications travel directly from your phone to your backend."],
  ],
  howTitle: "How it works",
  steps: [
    ["Enable Notification Access", "Allow DIAWW QRIS Bridge to read notifications in Android system settings."],
    ["Configure Webhook", "Enter your backend webhook endpoint URL and an optional secret token."],
    ["Select Monitored Apps", "Choose built-in merchants or select any installed app via Universal App Listener."],
    ["Receive Live Events", "Payments are parsed, queued, and dispatched instantly to your server."],
  ],
  payloadTitle: "Structured JSON Payload",
  payloadSub: "Every transaction is delivered with structured amount data plus the complete raw notification content.",
  merchantsTitle: "Supports Any Application",
  merchantsSub: "Use Universal App Listener to monitor any banking, payment, or POS app on your phone.",
  requestParser: "Read Documentation",
  requestParserHref: "/en/docs/setup/",
  requestParserHint: "Simply pick any installed app right from the app's home screen.",
  related: {
    title: "Pairs with qrisnamis",
    sub: "Generate dynamic QRIS with unique amounts or reference codes, then confirm payments instantly with DIAWW QRIS Bridge.",
    body: "Turn static QRIS into dynamic QRIS: add amount, fee, and custom invoice references easily.",
    web: "Visit website",
    repo: "View repo",
    imgAlt: "qrisnamis — static QRIS to dynamic",
  },
  screensTitle: "App screenshots",
  ctaTitle: "Ready to automate your payment workflow?",
  ctaSub: "Download the latest APK or build it yourself from source code.",
  build: "View source",
  supportTitle: "Support the Developer",
  supportSub: "DIAWW QRIS Bridge is 100% free and open source. If this tool helps your project or business, consider supporting ongoing development.",
  bagibagi: "Donate via BagiBagi",
  saweria: "Donate via Saweria",
  kofi: "Tip on Ko-fi",
  trakteer: "Tip on Trakteer",
  sponsor: "GitHub Sponsors",
  disclaimer:
    "DIAWW QRIS Bridge is designed for lawful notification monitoring on your own devices and endpoints. You are solely responsible for its usage.",
  disclaimerMore: "Read more",
  trademark:
    "Independent open-source project by DIAWW, built upon the MIT-licensed QRIS Hook core by Suriyadi. Not affiliated with Bank Indonesia or third-party merchant providers.",
  privacy: "Privacy policy",
  license: "Released under the MIT License.",
} as const;

export const dict = { id, en };
