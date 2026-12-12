import rss from '@astrojs/rss'
export const GET=({site})=>rss({
 site,title:'Rafael Fernández Morera',description:'Notes on applied AI and engineering',
 items:Object.values(import.meta.glob('./writing/*.md',{eager:true})).map(({url,frontmatter:f})=>({
 title:f.title,link:url,pubDate:new Date(f.date)
 })).sort((a,b)=>b.pubDate-a.pubDate)
})
