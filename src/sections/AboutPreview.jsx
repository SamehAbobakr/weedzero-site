import { Link } from 'react-router-dom'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'
import Reveal from '../components/Reveal.jsx'

const PREVIEW_SLUGS = ['problem', 'solution']

export default function AboutPreview() {
  const { t, lang } = useLang()
  const { rows } = useTable('project_overview')
  const items = PREVIEW_SLUGS.map((s) => rows.find((r) => r.slug === s)).filter(Boolean)
  if (!items.length) return null
  return (
    <Reveal as="section" className="section" id="overview">
      <div className="container">
        <h2 className="section__title">{t.aboutTitle}</h2>
        <div className="split-cards">
          {items.map((r) => (
            <article key={r.id} className="card card--plain">
              <h3>{pick(r, 'title', lang)}</h3>
              <p>{pick(r, 'summary', lang) || pick(r, 'body', lang)}</p>
            </article>
          ))}
        </div>
        <p className="section__more">
          <Link className="link" to="/about">{t.learnMore}</Link>
        </p>
      </div>
    </Reveal>
  )
}
