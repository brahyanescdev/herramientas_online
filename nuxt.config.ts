import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-06-01',
  ssr: false,

  experimental: {
    viteEnvironmentApi: true,
  },

  imports: {
    dirs: [
      'composables',
      'composables/ruleta',
      'composables/simulador',
    ],
  },

  modules: [
    'vuetify-nuxt-module',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/i18n',
  ],

  // Prefix por directorio para evitar conflictos de nombres entre herramientas
  components: [
    { path: '~/components', prefix: '', pathPrefix: false },
    { path: '~/components/ruleta', prefix: 'Ruleta', pathPrefix: false },
    { path: '~/components/simulador', prefix: 'Simulador', pathPrefix: false },
  ],

  css: [
    '@mdi/font/css/materialdesignicons.min.css',
    '~/assets/main.css',
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  vuetify: {
    moduleOptions: {
      importComposables: true,
    },
    vuetifyOptions: {
      icons: {
        defaultSet: 'mdi',
      },
      theme: {
        defaultTheme: 'light',
        themes: {
          light: {
            colors: {
              primary: '#1B5E20',
              'primary-darken-1': '#2E7D32',
              secondary: '#388E3C',
              accent: '#43A047',
              success: '#2E7D32',
              background: '#F5F5F5',
              surface: '#FFFFFF',
            },
          },
          dark: {
            colors: {
              primary: '#66BB6A',
              secondary: '#81C784',
              background: '#121212',
              surface: '#1E1E1E',
            },
          },
        },
        defaults: {
          VCard: { rounded: 'lg', elevation: 2 },
          VBtn: { rounded: 'lg' },
          VTextField: { variant: 'outlined', density: 'comfortable' },
          VSelect: { variant: 'outlined', density: 'comfortable' },
        },
      },
    },
  },

  i18n: {
    locales: [
      { code: 'en', name: 'English', file: 'en.json' },
      { code: 'es', name: 'Español', file: 'es.json' },
    ],
    defaultLocale: 'es',
    lazy: true,
    langDir: 'locales/',
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_lang',
      redirectOn: 'root',
      fallbackLocale: 'es',
    },
    vueI18n: './i18n.config.ts',
  },

  runtimeConfig: {
    public: {
      googleClientId: '',
      adsenseClientId: '',
    },
  },

  nitro: {
    output: {
      publicDir: 'dist',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1.0',
      title: 'Herramientas Online Gratis',
      meta: [
        { name: 'description', content: 'Colección de herramientas gratuitas online: ruleta aleatoria, simulador de crédito y más.' },
        { name: 'robots', content: 'index, follow' },
        { name: 'theme-color', content: '#4f46e5' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },
})
