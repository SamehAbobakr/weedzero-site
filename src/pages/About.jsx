import PageHeader from '../components/PageHeader.jsx'
import Media from '../components/Media.jsx'
import Reveal from '../components/Reveal.jsx'
import { TableState } from '../components/States.jsx'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'

export default function About() {
  const { t, lang } = useLang()
  const table = useTable('project_overview')
  return (
    <>
      <PageHeader title={t.aboutTitle} intro={t.aboutIntro} path="/about" />
      <div className="container page-body">
        <TableState table={table}>
          {(rows) => (
            <div className="about-list">
              {rows.map((r, i) => (
                <Reveal as="article" key={r.id} className={`about-item ${i % 2 ? 'is-flip' : ''}`}>
                  <div className="about-item__text">
                    <h2>{pick(r, 'title', lang)}</h2>
                    <p>{pick(r, 'body', lang)}</p>
                  </div>
                  {r.image_url && (
                    <figure className="frame">
                      <Media src={r.image_url} alt={pick(r, 'title', lang)} ratio="4 / 3" />
                      {r.is_concept_image && <figcaption className="concept-note">{t.concept}</figcaption>}
                    </figure>
                  )}
                </Reveal>
              ))}
            </div>
          )}
        </TableState>
      </div>
    </>
  )
}
