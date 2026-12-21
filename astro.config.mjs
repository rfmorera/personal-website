import {defineConfig} from 'astro/config'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  site: process.env.SITE_URL || 'https://rfmorera.com',
  redirects: {
    '/work/': '/about/#experience',
    '/reading/': '/library/?category=reading-notes',
    '/writing/': '/library/?category=technical-notes',
    '/writing/orders/': '/library/orders/',
    '/writing/search/': '/library/search/',
    '/writing/test-the-fast-solution/': '/library/test-the-fast-solution/',
    '/writing/unsolved-contest-problems/': '/library/unsolved-contest-problems/',
    '/teaching/': '/icpc/',
  },
  vite:{plugins:[tailwind()]},
  devToolbar:{enabled:false}
})
