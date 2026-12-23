// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: '3wakch | Software Engineer & Full Stack Developer',
      meta: [
        { name: 'description', content: 'Explore 3wakch’s portfolio, selected software projects, and skills in web development and UI/UX design.' },
        { name: 'google-site-verification', content: 'LYUe9a1CJYHTtdhyqSHWf-m51omDvor246dUuEAD8jQ' },
      ],
      link: [{ rel: 'canonical', href: 'https://3wakch.vercel.app/' }],
    },
  },
  modules: [
    '@nuxt/content',
  ],
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  css: [
    "~/assets/css/main.css"
  ],

})

