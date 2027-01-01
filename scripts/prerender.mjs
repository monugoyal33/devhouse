// Writes a real HTML file for every page, plus sitemap.xml, robots.txt and 404.html.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { render, getSeo, routes, site } from '../.ssr/entry-server.js'

const tpl = readFileSync('dist/index.html', 'utf8')
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const page = url => {
  const s = getSeo(url)
  const head = [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}">`,
    `<meta name="robots" content="${s.noindex ? 'noindex' : 'index, follow, max-image-preview:large'}">`,
    s.canonical && `<link rel="canonical" href="${s.canonical}">`,
    `<meta property="og:type" content="website">`, `<meta property="og:site_name" content="${esc(site.legalName)}">`,
    `<meta property="og:title" content="${esc(s.title)}">`, `<meta property="og:description" content="${esc(s.description)}">`,
    `<meta property="og:url" content="${s.canonical || site.url}">`, `<meta property="og:image" content="${s.image}">`,
    `<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    s.jsonLd && `<script type="application/ld+json" id="ld">${JSON.stringify(s.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
  return tpl.replace(/<title>.*?<\/title>/, () => head).replace('<div id="root"></div>', () => `<div id="root">${render(url)}</div>`)
}
for (const r of routes) { mkdirSync('dist' + r, { recursive: true }); writeFileSync(`dist${r}index.html`, page(r)) }
writeFileSync('dist/404.html', page('/404/'))
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `  <url><loc>${site.url}${r}</loc></url>`).join('\n')}\n</urlset>\n`)
const aiAgents = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Bingbot',
  'Applebot',
  'Applebot-Extended',
  'Amazonbot',
  'DuckDuckBot',
  'MistralAI-User',
]
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\n${aiAgents.map(agent => `User-agent: ${agent}\nAllow: /`).join('\n\n')}\n\nSitemap: ${site.url}/sitemap.xml\n`)
rmSync('.ssr', { recursive: true, force: true })
console.log(`Prerendered ${routes.length} pages`)
