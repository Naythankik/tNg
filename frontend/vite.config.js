import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// Public routes that should be indexed. Keep in sync with src/App.jsx.
const SITEMAP_PATHS = ['/', '/menu']

// Injects the canonical site URL into index.html and emits robots.txt + sitemap.xml.
function seoPlugin(siteUrl) {
  return {
    name: 'seo',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
      const urls = SITEMAP_PATHS.map((p) => `  <url><loc>${siteUrl}${p === '/' ? '/' : p}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || 'https://takengo.example').replace(/\/$/, '')
  return {
    plugins: [react(), seoPlugin(siteUrl)],
    define: { __SITE_URL__: JSON.stringify(siteUrl) },
  }
})
