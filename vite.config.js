import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Public routes (keep in sync with src/data/routes.js)
const ROUTES = ['/', '/about', '/how-it-works', '/components', '/team', '/timeline', '/gallery', '/documentation', '/challenges']

// Emits robots.txt / sitemap.xml and canonical + og:url tags only when VITE_SITE_URL is set.
function seoFiles(siteUrl) {
  const base = (siteUrl || '').trim().replace(/\/+$/, '')
  return {
    name: 'weedzero-seo-files',
    transformIndexHtml() {
      if (!base) return []
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: `${base}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: `${base}/` }, injectTo: 'head' },
      ]
    },
    generateBundle() {
      const robots = base ? `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n` : 'User-agent: *\nAllow: /\n'
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (base) {
        const urls = ROUTES.map((p) => `  <url><loc>${base}${p === '/' ? '/' : p}</loc></url>`).join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), seoFiles(env.VITE_SITE_URL)],
    build: { target: 'es2020', sourcemap: false },
  }
})
