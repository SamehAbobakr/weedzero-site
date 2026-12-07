import PageHeader from '../components/PageHeader.jsx'
import Media from '../components/Media.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import Reveal from '../components/Reveal.jsx'
import { TableState } from '../components/States.jsx'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'
import { mediaUrl } from '../services/content.js'

export default function Challenges() {
  const { t, lang } = useLang()
  const table = useTable('challenges')
  return (
    <>
      <PageHeader title={t.challengesTitle} intro={t.challengesIntro} path="/challenges" />
      <div className="container container--narrow page-body">
        <TableState table={table}>
          {(rows) => (
            <div className="stack">
              {rows.map((r) => (
                <Reveal as="article" key={r.id} className="card challenge">
                  <header className="challenge__head">
                    <h2>{pick(r, 'title', lang)}</h2>
                    <StatusBadge status={r.status} />
                  </header>
                  <dl className="challenge__body">
                    <div><dt>{t.problem}</dt><dd>{pick(r, 'problem', lang)}</dd></div>
                    {pick(r, 'cause', lang) && <div><dt>{t.cause}</dt><dd>{pick(r, 'cause', lang)}</dd></div>}
                    <div><dt>{t.solution}</dt><dd>{pick(r, 'solution', lang)}</dd></div>
                  </dl>
                  {r.video_url ? (
                    <video src={mediaUrl(r.video_url)} poster={mediaUrl(r.image_url) || undefined} controls preload="none" playsInline />
                  ) : (
                    r.image_url && <Media src={r.image_url} alt={pick(r, 'title', lang)} ratio="16 / 9" />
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
