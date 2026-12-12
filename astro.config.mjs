import {defineConfig} from 'astro/config'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  site: process.env.SITE_URL || 'https://rfmorera.com',
  vite:{plugins:[tailwind()]},
  devToolbar:{enabled:false}
})
