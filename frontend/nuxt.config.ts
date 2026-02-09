export default defineNuxtConfig({

  modules: [
    '~/modules/laravel',
    '@nuxt/scripts',
    '@nuxt/ui',
    '@nuxt/eslint',
    [
      '@nuxt/image',
      {
        domains: ['127.0.0.1', 'localhost', '127.0.0.1:8000/api'],
        domains: ['127.0.0.1', 'localhost'],
      },
    ],
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-og-image',
    'nuxt-lazy-hydrate',
  ],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' },
        { rel: 'preconnect', href: '127.0.0.1:8000/api' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://www.nuxt-commerce.dev',
  },

  colorMode: {
    preference: 'dark',
  },

  runtimeConfig: {
    public: {
      siteUrl: 'https://www.nuxt-commerce.dev',
      laravelApiUrl: process.env.LARAVEL_API_URL || 'http://localhost:8000/api',
    },
  },

  routeRules: {
    '/**': {
      robots: true,
      isr: process.env.NODE_ENV === 'development' ? false : 60,
    },
  },

  future: {
    compatibilityVersion: 4,
  },

  experimental: {
    viewTransition: true,
  },

  compatibilityDate: '2024-11-11',

  eslint: {
    config: {
      stylistic: {
        quotes: 'single',
      },
    },
  },

  icon: {
    // We have to add icons to the client bundle because otherwise the icons do not appear sometimes on client side navigation.
    clientBundle: {
      scan: true,
      includeCustomCollections: true,
      sizeLimitKb: 256,
    },
  },

  sitemap: {
    sources: [
      '/api/__sitemap__/urls',
    ],
  },
})
