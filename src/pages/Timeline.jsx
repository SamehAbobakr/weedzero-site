import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import Media from '../components/Media.jsx'
import { TableState } from '../components/States.jsx'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'

function fmt(date, lang) {
  if (!date) return ''
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return String(date)
  return d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { year: 'numeric', month: 'long' })
}

export default function Timeline() {
  const { t, lang } = useLang()
  const table = useTable('timeline_events')
  return (
    <>
      <PageHeader title={t.timelineTitle} intro={t.timelineIntro} path="/timeline" />
      <div className="container container--narrow page-body">
        <TableState table={table}>
          {(rows) => (
            <ol className="timeline">
              {rows.map((r, i) => (
                <Reveal as="li" key={r.id} className="timeline__item">
                  <span className="timeline__n" dir="ltr">{i + 1}</span>
                  <div>
                    {r.event_date && <time className="muted" dateTime={r.event_date}>{fmt(r.event_date, lang)}</time>}
                    <h2>{pick(r, 'title', lang)}</h2>
                    <p>{pick(r, 'description', lang)}</p>
                    {r.image_url && <Media src={r.image_url} alt={pick(r, 'title', lang)} ratio="16 / 9" />}
                  </div>
                </Reveal>
              ))}
            </ol>
          )}
        </TableState>
      </div>
    </>
  )
}
