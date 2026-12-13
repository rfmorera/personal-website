# Rafael Fernández Morera

Static Astro site with Tailwind, Markdown articles, RSS and Pagefind.

Use Node.js 22.12+ or 24. Run `npm ci`, then `npm run dev`. For search, run `npm run build` and `npm run preview`. Deploy the contents of `dist/` at the domain root. Set SITE_URL to the production origin before building if different from https://rfmorera.com.

Add articles to `src/pages/writing/` using the layout, title, topic and quoted ISO date of an existing article. The writing list and feed update on build.

## Edit the site

- Edit the top menu in the `nav` array in `src/Layout.astro`. Each entry has a display label and URL.
- Edit the homepage introduction and illustration in `src/pages/[...section].astro`.
- Edit experience in `src/pages/about.md` and add books, papers, or articles with your notes in `src/pages/reading.md`.
- Add `tags: [icpc]` to a Markdown article under `src/pages/writing/` to list it automatically on the ICPC page. Update the course index in `src/pages/icpc.astro` with links to the materials in the [course repository](https://github.com/rfmorera/competitive-programming-course).
- To create a page, copy the frontmatter pattern in `src/pages/reading.md` into a new Markdown file in `src/pages/` and give it a new title. The filename becomes its URL. Add the URL to the top menu if you want it listed there.
