# Rafael Fernández Morera

Static Astro site with Tailwind, Markdown articles, RSS and Pagefind.

Use Node.js 22.12+ or 24. Run `npm ci`, then `npm run dev`. For search, run `npm run build` and `npm run preview`. Deploy the contents of `dist/` at the domain root. Set SITE_URL to the production origin before building if different from https://rfmorera.com.

Add Markdown entries to `src/content/library/` using an existing entry as a template. Use `case-studies`, `technical-notes`, or `reading-notes` as the category. The filename becomes the Library URL. Add an optional `tldr` for a summary at the top of the article and in its previews. When it is empty, previews use `description`. Dated entries also appear in the RSS feed.

## Edit the site

- Edit the top menu in the `nav` array in `src/Layout.astro`. Each entry has a display label and URL.
- Edit the homepage introduction and illustration in `src/pages/[...section].astro`.
- Edit experience in `src/pages/about.md` and the course index in `src/pages/icpc.astro`.
