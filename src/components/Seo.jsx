import { useEffect } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useSite } from '../lib/SiteContext.jsx'
import { pick } from '../lib/localize.js'

function setMeta(selector, attr, value, create) {
  let el = document.head.querySelector(selector)
  if (!el && create) {
    el = document.createElement(create.tag)
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v))
    document.head.appendChild(el)
  }
  if (el) el.setAttribute(attr, value)
}

/** Runtime title / description / Open Graph / Twitter / JSON-LD. Canonical uses VITE_SITE_URL when set. */
export default function Seo({ title, path = '/' }) {
  const { lang } = useLang()
  const { settings } = useSite()
  const name = settings.project_name
  const description = pick(settings, 'description', lang) || pick(settings, 'tagline', lang)
  const full = title ? `${title} | ${name}` : `${name} — ${settings.tagline_en}`

  useEffect(() => {
    document.title = full
    const site = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
    setMeta('meta[name="description"]', 'content', description, { tag: 'meta', attrs: { name: 'description' } })
    setMeta('meta[property="og:title"]', 'content', full, { tag: 'meta', attrs: { property: 'og:title' } })
    setMeta('meta[property="og:description"]', 'content', description, { tag: 'meta', attrs: { property: 'og:description' } })
    setMeta('meta[name="twitter:title"]', 'content', full, { tag: 'meta', attrs: { name: 'twitter:title' } })
    setMeta('meta[name="twitter:description"]', 'content', description, { tag: 'meta', attrs: { name: 'twitter:description' } })
    setMeta('meta[property="og:locale"]', 'content', lang === 'ar' ? 'ar_AR' : 'en_US', { tag: 'meta', attrs: { property: 'og:locale' } })
    if (site) {
      setMeta('link[rel="canonical"]', 'href', site + path, { tag: 'link', attrs: { rel: 'canonical' } })
      setMeta('meta[property="og:url"]', 'content', site + path, { tag: 'meta', attrs: { property: 'og:url' } })
    }
    let ld = document.getElementById('wz-jsonld')
    if (!ld) {
      ld = document.createElement('script')
      ld.id = 'wz-jsonld'
      ld.type = 'application/ld+json'
      document.head.appendChild(ld)
    }
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name,
      alternateName: settings.tagline_en,
      description,
      inLanguage: lang,
      genre: 'Engineering graduation project',
      ...(site ? { url: site + path } : {}),
    })
  }, [full, description, lang, path, name, settings.tagline_en])

  return null
}
