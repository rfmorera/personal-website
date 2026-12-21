import { defineMiddleware } from 'astro:middleware'
import { parse, serialize } from 'parse5'

function opensExternally(href, pageUrl, siteUrl) {
  try {
    const destination = new URL(href, pageUrl)
    return (destination.protocol === 'http:' || destination.protocol === 'https:')
      && destination.host !== pageUrl.host
      && destination.host !== siteUrl?.host
  } catch {
    return false
  }
}

export const onRequest = defineMiddleware(async ({ url, site }, next) => {
  const response = await next()
  if (!response.body || !response.headers.get('content-type')?.includes('text/html')) {
    return response
  }

  const html = await response.text()
  const document = parse(html)
  const nodes = [document]
  let changed = false

  while (nodes.length) {
    const node = nodes.pop()
    if (node.childNodes) nodes.push(...node.childNodes)
    if (node.tagName !== 'a') continue

    const href = node.attrs.find(({ name }) => name === 'href')
    if (!href || !opensExternally(href.value, url, site)) continue

    const target = node.attrs.find(({ name }) => name === 'target')
    if (target) target.value = '_blank'
    else node.attrs.push({ name: 'target', value: '_blank' })

    const rel = node.attrs.find(({ name }) => name === 'rel')
    const tokens = new Set(rel?.value.split(/\s+/).filter(token => token && token.toLowerCase() !== 'opener'))
    tokens.add('noopener')
    if (rel) rel.value = [...tokens].join(' ')
    else node.attrs.push({ name: 'rel', value: 'noopener' })

    changed = true
  }

  if (!changed) return new Response(html, response)

  const headers = new Headers(response.headers)
  headers.delete('content-length')
  return new Response(serialize(document), {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
})
