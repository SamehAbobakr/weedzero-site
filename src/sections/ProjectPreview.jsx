import { Link } from 'react-router-dom'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'
import Media from '../components/Media.jsx'
import Reveal from '../components/Reveal.jsx'

export default function ProjectPreview() {
  const { t, lang } = useLang()
  const { rows } = useTable('project_overview')
  const row = rows.find((r) => r.slug === 'robot-idea')
  if (!row) return null
  return (
    <Reveal as="section" className="section section--alt">
      <div className="container feature">
        <div className="feature__text">
          <h2 className="section__title">{pick(row, 'title', lang) || t.previewTitle}</h2>
          <p>{pick(row, 'summary', lang) || pick(row, 'body', lang)}</p>
          <Link className="btn btn--primary" to="/how-it-works">{t.seeHow}</Link>
        </div>
        {row.image_url && (
          <figure className="frame">
            <Media src={row.image_url} alt={pick(row, 'title', lang)} ratio="4 / 3" />
            {row.is_concept_image && <figcaption className="concept-note">{t.concept}</figcaption>}
          </figure>
        )}
      </div>
    </Reveal>
  )
}
