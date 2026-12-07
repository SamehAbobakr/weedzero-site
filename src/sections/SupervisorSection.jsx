import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'
import Avatar from '../components/Avatar.jsx'

/** Hidden entirely unless an approved, visible supervisor row exists. */
export default function SupervisorSection() {
  const { t, lang } = useLang()
  const { rows } = useTable('supervisors')
  if (!rows.length) return null
  return (
    <section className="section" aria-labelledby="sup-title">
      <div className="container">
        <h2 id="sup-title" className="section__title">{t.supervisor}</h2>
        <div className="supervisors">
          {rows.map((r) => (
            <article key={r.id} className="card sup">
              <Avatar src={r.photo_url} alt={pick(r, 'name', lang)} />
              <div>
                <h3>{pick(r, 'name', lang)}</h3>
                {pick(r, 'degree', lang) && <p>{pick(r, 'degree', lang)}</p>}
                {pick(r, 'department', lang) && <p className="muted">{pick(r, 'department', lang)}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
