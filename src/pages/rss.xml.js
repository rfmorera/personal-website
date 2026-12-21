import rss from '@astrojs/rss'
import { getArticleExcerpt, getLibraryEntries } from '../lib/library'

export async function GET({ site }) {
  const entries = await getLibraryEntries()
  const items = entries
    .filter(({ data }) => data.date)
    .map(({ id, data }) => ({
      title: data.title,
      link: `/library/${id}/`,
      pubDate: data.date,
      description: getArticleExcerpt(data),
    }))
    .sort((a, b) => b.pubDate - a.pubDate)

  return rss({
    site,
    title: 'Rafael Fernández Morera',
    description: 'Notes on applied AI and engineering',
    items,
  })
}
