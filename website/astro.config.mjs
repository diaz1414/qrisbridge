import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://qrisbridge.diaww.my.id",
  integrations: [
    starlight({
      title: "DIAWW QRIS Bridge",
      description: "Open source Android app that turns QRIS and custom app payment notifications into real-time webhooks.",
      favicon: "/favicon.svg",
      head: [
        { tag: "meta", attrs: { property: "og:image", content: "https://qrisbridge.diaww.my.id/og.png" } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { name: "twitter:image", content: "https://qrisbridge.diaww.my.id/og.png" } },
        { tag: "meta", attrs: { name: "theme-color", content: "#4F46E5" } },
      ],
      defaultLocale: "root",
      locales: {
        root: { label: "Bahasa Indonesia", lang: "id" },
        en: { label: "English", lang: "en" },
      },
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/diaz1414/qrisbridge" },
      ],
      customCss: ["./src/styles/global.css"],
      sidebar: [
        {
          label: "Mulai",
          translations: { en: "Getting started" },
          items: [
            { slug: "docs", label: "Pengantar", translations: { en: "Introduction" } },
            { slug: "docs/setup", label: "Instalasi & setup", translations: { en: "Install & setup" } },
            { slug: "docs/modes", label: "Mode Active & Debug", translations: { en: "Active & Debug mode" } },
          ],
        },
        {
          label: "Integrasi",
          translations: { en: "Integration" },
          items: [
            { slug: "docs/webhook", label: "Webhook payload", translations: { en: "Webhook payload" } },
            { slug: "docs/delivery", label: "Pengiriman & retry", translations: { en: "Delivery & retry" } },
          ],
        },
        {
          label: "Aplikasi",
          translations: { en: "Applications" },
          items: [
            { slug: "docs/merchants", label: "Merchant didukung", translations: { en: "Supported merchants" } },
            { slug: "docs/request-parser", label: "Universal App Listener", translations: { en: "Universal App Listener" } },
          ],
        },
        {
          label: "Kontribusi",
          translations: { en: "Contributing" },
          items: [
            { slug: "docs/add-parser", label: "Menambah parser", translations: { en: "Adding a parser" } },
            { slug: "docs/build", label: "Build & rilis", translations: { en: "Build & release" } },
            { slug: "docs/privacy", label: "Kebijakan privasi", translations: { en: "Privacy policy" } },
            { slug: "docs/disclaimer", label: "Disclaimer & lisensi", translations: { en: "Disclaimer & license" } },
          ],
        },
      ],
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
