import {defineConfig} from 'astro/config'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  site: process.env.SITE_URL || 'https://rfmorera.com',
  redirects: {
    '/work/': '/about/#experience',
    '/library/': '/reading/',
    '/teaching/': '/icpc/',
  },
  vite:{plugins:[tailwind()]},
  devToolbar:{enabled:false}
})
