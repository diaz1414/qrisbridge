export type Locale = "id" | "en";

export const REPO = "https://github.com/diaz1414/qrisbridge";
export const RELEASES = `${REPO}/releases/latest`;
export const DEVELOPER_WEB = "https://diaww.my.id";
export const BAGIBAGI = "https://bagibagi.co/Diaww";
export const SAWERIA = "https://saweria.co/diaw14";
export const KOFI = "https://ko-fi.com/diaww14";

export const merchants = [
  { name: "Universal App Listener", pkg: "Semua Aplikasi Terpasang", badge: "Fitur Utama" },
  { name: "BCA Mobile", pkg: "com.bca", badge: "Universal" },
  { name: "Mandiri Livin'", pkg: "id.co.mandiri.livin", badge: "Universal" },
  { name: "BRI Merchant", pkg: "id.co.bri.brispot.merchant", badge: "Bawaan" },
  { name: "GoPay Merchant", pkg: "com.gopay.merchant", badge: "Bawaan" },
  { name: "DANA Bisnis", pkg: "id.dana", badge: "Bawaan" },
  { name: "InterActive QRIS", pkg: "com.interactive.interactiveqrcode", badge: "Bawaan" },
  { name: "ShopeePay / Kasir POS", pkg: "Semua App Android", badge: "Universal" },
];

export const sampleSimulations = [
  {
    id: "bca",
    app: "BCA mobile",
    pkg: "com.bca",
    title: "Transfer QRIS Masuk",
    text: "QRIS Rp75.000 dari SITI NURHALIZA berhasil diterima di rekening Anda.",
    amount: 75000,
    sender: "SITI NURHALIZA",
  },
  {
    id: "gopay",
    app: "GoPay Merchant",
    pkg: "com.gopay.merchant",
    title: "Pembayaran Diterima",
    text: "Hore! Pembayaran QRIS sebesar Rp25.500 dari RIANTO telah masuk.",
    amount: 25500,
    sender: "RIANTO",
  },
  {
    id: "dana",
    app: "DANA Bisnis",
    pkg: "id.dana",
    title: "Uang Masuk",
    text: "Kamu menerima pembayaran QRIS Rp120.000 dari BUDI SANTOSO.",
    amount: 120000,
    sender: "BUDI SANTOSO",
  },
  {
    id: "mandiri",
    app: "Livin' by Mandiri",
    pkg: "id.co.mandiri.livin",
    title: "QR Pembayaran Berhasil",
    text: "Dana sebesar IDR 45,000 dari ANDI WIJAYA telah dikreditkan ke tabungan Anda.",
    amount: 45000,
    sender: "ANDI WIJAYA",
  },
];

export const payload = `{
  "event_id": "b3f6784d-2a19-4b68-98e2-f3e498c52119",
  "type": "qris.payment.success",
  "merchant_id": "com.bca",
  "source_app": "BCA mobile",
  "received_at": "2026-11-30T12:00:00+07:00",
  "payment": {
    "amount": 75000,
    "currency": "IDR",
    "sender_name": "SITI NURHALIZA",
    "payment_source": "BCA mobile"
  },
  "notification": {
    "source_package": "com.bca",
    "source_app": "BCA mobile",
    "title": "Transfer QRIS Masuk",
    "text": "QRIS Rp75.000 dari SITI NURHALIZA berhasil diterima di rekening Anda.",
    "big_text": "QRIS Rp75.000 dari SITI NURHALIZA berhasil diterima di rekening Anda.",
    "received_at": "2026-11-30T12:00:00+07:00"
  },
  "raw": {
    "title": "Transfer QRIS Masuk",
    "text": "QRIS Rp75.000 dari SITI NURHALIZA berhasil diterima di rekening Anda."
  }
}`;

const id = {
  lang: "id",
  docsBase: "/docs/",
  home: "/",
  other: { label: "English", href: "/en/" },
  title: "DIAWW QRIS Bridge — Notifikasi Pembayaran QRIS & Bank Jadi Webhook Real-time",
  ogImage: "/og.png",
  ogImageAlt: "DIAWW QRIS Bridge — Ubah notifikasi pembayaran jadi webhook",
  ogLocale: "id_ID",
  description:
    "Aplikasi Android open source untuk menangkap notifikasi pembayaran QRIS, e-wallet, dan bank apa pun secara lokal lalu mengirimkannya secara real-time ke webhook backend Anda.",
  nav: {
    features: "Fitur",
    simulator: "Simulator",
    how: "Cara Kerja",
    apps: "Aplikasi",
    docs: "Dokumentasi",
    support: "Donasi",
  },
  hero: {
    badge: "100% Open Source • Zero Broker Fee • Android Native",
    h1a: "Ubah Notifikasi Pembayaran",
    h1b: "Jadi Webhook Real-time.",
    sub: "DIAWW QRIS Bridge menangkap notifikasi transaksi QRIS, perbankan, dan e-wallet di Android Anda, mengekstrak nominal rupiah secara presisi, lalu mengirimkannya langsung ke server backend Anda secara instan dan aman.",
    download: "Download APK Terbaru",
    docs: "Buka Dokumentasi",
    github: "Bintang di GitHub",
  },
  stats: [
    { label: "Biaya Transaksi", value: "0%" },
    { label: "Latensi Pemrosesan", value: "< 250ms" },
    { label: "Aplikasi Didukung", value: "Universal" },
    { label: "Privasi Data", value: "100% Lokal" },
  ],
  featuresTitle: "Kenapa Memilih DIAWW QRIS Bridge?",
  featuresSub: "Arsitektur modern yang dirancang khusus untuk otomasi pembayaran tanpa perantara dan tanpa biaya langganan bulanan.",
  features: [
    {
      title: "Universal App Listener",
      body: "Pilih aplikasi bank, kasir, atau e-wallet apa pun yang terpasang di smartphone Anda. Sistem akan langsung memantau transaksi secara otomatis.",
      tag: "Flagship",
    },
    {
      title: "Filter Promo & Iklan Pintar",
      body: "Secara cerdas membedakan transaksi riil dengan notifikasi promo, voucher diskon, cashback belanja, atau transaksi yang kadaluarsa/gagal.",
      tag: "AI Regex",
    },
    {
      title: "Ekstraksi Rupiah Presisi",
      body: "Dukungan multi-format canggih (Rp10.000, Rp 10.123, IDR 50,000, hingga desimal Rp15.000,00) menjadi integer nominal bersih.",
      tag: "Akurat",
    },
    {
      title: "Multi-Endpoint Webhook",
      body: "Arahkan tiap aplikasi ke endpoint backend yang berbeda atau gunakan default endpoint lengkap dengan header keamanan X-Webhook-Secret.",
      tag: "Flexible",
    },
    {
      title: "Antrean & Retry Tangguh",
      body: "Transaksi tersimpan aman di SQLite Room database. Jika server Anda offline, WorkManager akan mencoba mengirim ulang dengan exponential backoff.",
      tag: "Handal",
    },
    {
      title: "Privasi Penuh & Tanpa Perantara",
      body: "Data transaksi mengalir langsung dari ponsel Anda ke server Anda sendiri. Tidak ada perantara pihak ketiga, tidak ada biaya per transaksi.",
      tag: "Self-hosted",
    },
  ],
  simulatorTitle: "Simulasi Interaktif Webhook",
  simulatorSub: "Coba klik salah satu simulasi notifikasi di bawah ini untuk melihat bagaimana DIAWW QRIS Bridge mengekstrak data dan memformat payload JSON secara real-time.",
  simulateBtn: "Uji Notifikasi",
  howTitle: "Cara Kerja Dalam 4 Langkah Mudah",
  steps: [
    {
      step: "01",
      title: "Izinkan Akses Notifikasi",
      body: "Berikan izin akses notifikasi di sistem Android agar DIAWW QRIS Bridge dapat membaca transaksi masuk.",
    },
    {
      step: "02",
      title: "Tentukan Webhook Endpoint",
      body: "Masukkan URL server backend Anda (Node.js, Laravel, Go, Python, dll.) dan secret token untuk autentikasi.",
    },
    {
      step: "03",
      title: "Pilih Aplikasi Yang Dipantau",
      body: "Gunakan Universal App Listener untuk mencentang aplikasi bank atau merchant terinstal di perangkat Anda.",
    },
    {
      step: "04",
      title: "Otomasi Berjalan Real-time",
      body: "Setiap ada pembayaran masuk, nominal otomatis diekstrak dan webhook dikirim dalam hitungan milidetik.",
    },
  ],
  appsTitle: "Didukung Penuh untuk Aplikasi Apa Saja",
  appsSub: "Selain merchant terkemuka, fitur Universal App Listener menjamin kompatibilitas dengan semua aplikasi pembayaran di perangkat Anda.",
  payloadTitle: "Struktur Payload JSON Standar",
  payloadSub: "Format payload yang konsisten, bersih, dan mudah di-parse oleh framework backend apa pun.",
  screensTitle: "Antarmuka Modern & Responsif",
  screensSub: "Dibangun dengan Jetpack Compose native, tampilan modern bertema fintech dengan performa cepat dan konsumsi daya baterai yang efisien.",
  ctaTitle: "Mulai Otomasi Pembayaran Anda Sekarang",
  ctaSub: "Gratis selamanya, open source berlisensi MIT, dan 100% di bawah kendali Anda sendiri.",
  supportTitle: "Dukung Pengembang & Donasi Kopi",
  supportSub: "DIAWW QRIS Bridge dikembangkan dan dirawat secara open source oleh DIAWW. Jika proyek ini mempermudah bisnis Anda, dukung pengembang melalui donasi:",
  bagibagi: "Dukung via BagiBagi",
  saweria: "Dukung via Saweria",
  kofi: "Dukung via Ko-fi",
  disclaimer:
    "DIAWW QRIS Bridge disediakan untuk pemantauan notifikasi yang sah pada perangkat dan endpoint milik Anda sendiri. Pengguna bertanggung jawab penuh atas penggunaan perangkat lunak ini.",
  disclaimerMore: "Selengkapnya",
  trademark:
    "Proyek open source independen yang dikembangkan dan dikelola oleh DIAWW. Dibangun dengan basis kode open source QRIS Hook berlisensi MIT karya Suriyadi. Tidak berafiliasi dengan Bank Indonesia atau merchant pihak ketiga.",
  privacy: "Kebijakan Privasi",
  license: "Lisensi MIT.",
} as const;

const en = {
  lang: "en",
  docsBase: "/en/docs/",
  home: "/en/",
  other: { label: "Bahasa Indonesia", href: "/" },
  title: "DIAWW QRIS Bridge — Turn Payment Notifications into Real-time Webhooks",
  ogImage: "/og-en.png",
  ogImageAlt: "DIAWW QRIS Bridge — Turn payment notifications into real-time webhooks",
  ogLocale: "en_US",
  description:
    "Open source Android native app that captures QRIS, banking, and e-wallet notifications locally and dispatches real-time webhooks to your server.",
  nav: {
    features: "Features",
    simulator: "Simulator",
    how: "How It Works",
    apps: "Apps",
    docs: "Documentation",
    support: "Donate",
  },
  hero: {
    badge: "100% Open Source • Zero Broker Fee • Android Native",
    h1a: "Turn Payment Notifications",
    h1b: "Into Real-time Webhooks.",
    sub: "DIAWW QRIS Bridge captures QRIS, banking, and e-wallet payment notifications on your Android device, extracts exact Rupiah amounts, and dispatches instant, secure webhooks directly to your server.",
    download: "Download Latest APK",
    docs: "Explore Documentation",
    github: "Star on GitHub",
  },
  stats: [
    { label: "Broker Fees", value: "0%" },
    { label: "Dispatch Latency", value: "< 250ms" },
    { label: "App Support", value: "Universal" },
    { label: "Data Privacy", value: "100% Local" },
  ],
  featuresTitle: "Why Choose DIAWW QRIS Bridge?",
  featuresSub: "Engineered specifically for self-hosted payment automation without recurring fees or vendor lock-in.",
  features: [
    {
      title: "Universal App Listener",
      body: "Pick any installed banking, POS, or e-wallet app on your smartphone. The engine parses transactions automatically.",
      tag: "Flagship",
    },
    {
      title: "Smart Promo & Ad Filter",
      body: "Intelligently distinguishes authentic incoming payments from promotional push notices, vouchers, cashbacks, or expired transactions.",
      tag: "AI Regex",
    },
    {
      title: "Precision Rupiah Extraction",
      body: "Handles complex currency formats (Rp10.000, Rp 10.123, IDR 50,000, and Rp15.000,00) into clean numerical integers.",
      tag: "Accurate",
    },
    {
      title: "Multi-Endpoint Webhooks",
      body: "Route distinct merchant apps to specific backend URLs or fall back to a default endpoint with X-Webhook-Secret security headers.",
      tag: "Flexible",
    },
    {
      title: "Resilient Offline Queue",
      body: "Transactions are stored persistently in Room SQLite. When your backend is unreachable, WorkManager retries with exponential backoff.",
      tag: "Reliable",
    },
    {
      title: "100% Private & Self-Hosted",
      body: "Payment data travels directly from your smartphone to your backend. No intermediary SaaS servers, no transaction commissions.",
      tag: "Self-hosted",
    },
  ],
  simulatorTitle: "Interactive Webhook Simulator",
  simulatorSub: "Click any simulated notification sample below to see how DIAWW QRIS Bridge parses the incoming alert and delivers structured JSON in real-time.",
  simulateBtn: "Simulate Alert",
  howTitle: "How It Works in 4 Steps",
  steps: [
    {
      step: "01",
      title: "Grant Notification Access",
      body: "Allow DIAWW QRIS Bridge to read system notifications in your Android device settings.",
    },
    {
      step: "02",
      title: "Configure Webhook Endpoint",
      body: "Enter your server URL (Node.js, Laravel, Go, Python, etc.) and an optional secret token for verification.",
    },
    {
      step: "03",
      title: "Choose Monitored Apps",
      body: "Use the Universal App Listener to select any banking or merchant application installed on your phone.",
    },
    {
      step: "04",
      title: "Real-time Automation",
      body: "As soon as a payment notification arrives, the amount is parsed and dispatched to your server within milliseconds.",
    },
  ],
  appsTitle: "Compatible with Any Android App",
  appsSub: "In addition to built-in merchant presets, the Universal App Listener guarantees compatibility with all payment apps on your phone.",
  payloadTitle: "Structured JSON Payload",
  payloadSub: "Consistent, clean, and developer-friendly JSON format easily consumed by any backend stack.",
  screensTitle: "Modern & Fluid Jetpack Compose UI",
  screensSub: "Built with native Jetpack Compose for modern fintech aesthetics, rapid responsiveness, and ultra-low battery drain.",
  ctaTitle: "Automate Your Payment Infrastructure Today",
  ctaSub: "Free forever, open-source under MIT, and 100% under your direct control.",
  supportTitle: "Support the Developer",
  supportSub: "DIAWW QRIS Bridge is created and maintained as open source by DIAWW. If this project powers your business, consider buying the developer a coffee:",
  bagibagi: "Support via BagiBagi",
  saweria: "Support via Saweria",
  kofi: "Tip on Ko-fi",
  disclaimer:
    "DIAWW QRIS Bridge is provided for lawful notification monitoring on your own devices and endpoints. You are solely responsible for its usage.",
  disclaimerMore: "Read more",
  trademark:
    "Independent open-source project created and maintained by DIAWW. Built on the MIT-licensed QRIS Hook core by Suriyadi. Not affiliated with Bank Indonesia or third-party merchant providers.",
  privacy: "Privacy Policy",
  license: "Released under MIT License.",
} as const;

export const dict = { id, en };
