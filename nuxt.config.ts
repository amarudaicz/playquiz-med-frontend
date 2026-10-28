import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@vite-pwa/nuxt"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  vite: {
    plugins: [tailwindcss()],
  },

  css: ["~/assets/css/main.css"],

  // Sin prefijo por carpeta: components/ui/InputText.vue => <InputText />
  components: [{ path: "~/components", pathPrefix: false }],

  runtimeConfig: {
    public: {
      // Se sobreescribe con NUXT_PUBLIC_API_BASE
      apiBase: "http://localhost:8000/api",
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: "es" },
      title: "PlayQuiz Med",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
    },
  },

  pwa:{
    registerType: 'autoUpdate',
    manifest: {
      name: 'PlayQuiz Med',
      short_name: 'PlayQuiz Med',
      theme_color: '#ffffff',
      icons: [
        {
          src: '/icon.png',
          sizes: '512x512',
          type: 'image/png',
        },
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'],
      // runtimeCaching: [
      //   {
      //     urlPattern: /^https?:\/\/api\.example\.com\/.*/,
      //     handler: 'StaleWhileRevalidate',
      //     options: {
      //       cacheName: 'api-cache',
      //       expiration: {
      //         maxEntries: 500,
      //         maxAgeSeconds: 60 * 60 * 24 * 30, // 30 días
      //       },
      //     },
      //   },
      // ],
    },
    devOptions: {
      enabled: true,
    }
  }
});
