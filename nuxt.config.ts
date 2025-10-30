export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: [
    '@nuxt/image',
    '@nuxt/eslint',
    '@pinia/nuxt'
  ],
  
  app: {
    head: {
      title: 'Nuxt', 
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },
  
  css: [
    '@/assets/styles/style.scss'
  ],
  
  
  
})
