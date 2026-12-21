import { getCollection, type CollectionEntry } from 'astro:content'

export const categoryLabels = {
  'case-studies': 'Case Studies',
  'technical-notes': 'Technical Notes',
  'reading-notes': 'Reading Notes',
}

const categoryOrder = Object.keys(categoryLabels)

export async function getLibraryEntries() {
  const entries = await getCollection('library')
  return entries.sort((a, b) =>
    categoryOrder.indexOf(a.data.category) - categoryOrder.indexOf(b.data.category)
    || a.data.order - b.data.order
    || (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0)
    || a.data.title.localeCompare(b.data.title)
  )
}

export function getArticleExcerpt({ tldr, description }: CollectionEntry<'library'>['data']) {
  return tldr || description
}
