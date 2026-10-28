import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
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
});
