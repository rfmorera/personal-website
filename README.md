# Rafael Fernández Morera

Static Astro site with Tailwind, Markdown articles, RSS and Pagefind.

Use Node.js 22.12+ or 24. Run `npm ci`, then `npm run dev`. For search, run `npm run build` and `npm run preview`. Deploy the contents of `dist/` at the domain root. Set SITE_URL to the production origin before building if different from https://rfmorera.com.

Add articles to `src/pages/writing/` using the layout, title, topic and quoted ISO date of an existing article. The writing list and feed update on build. Edit section entries and the lab in `src/pages/[...section].astro`. Shared navigation and styles live in `src/Layout.astro`.
