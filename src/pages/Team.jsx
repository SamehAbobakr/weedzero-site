import PageHeader from '../components/PageHeader.jsx'
import Avatar from '../components/Avatar.jsx'
import SupervisorSection from '../sections/SupervisorSection.jsx'
import { TableState } from '../components/States.jsx'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useSite } from '../lib/SiteContext.jsx'
import { pick } from '../lib/localize.js'

export default function Team() {
  const { t, lang } = useLang()
  const { settings } = useSite()
  const table = useTable('team_members')
  const org = [
    ['university', t.university],
    ['college', t.college],
    ['department', t.department],
  ]
    .map(([k, label]) => [label, pick(settings, k, lang)])
    .filter(([, v]) => v)
  return (
    <>
      <PageHeader title={t.teamTitle} intro={t.teamIntro} path="/team" />
      {org.length > 0 && (
        <div className="container">
          <dl className="org">
            {org.map(([label, v]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <SupervisorSection />
      <div className="container page-body">
        <TableState table={table}>
          {(rows) => (
            <ul className="team-grid">
              {rows.map((m) => (
                <li key={m.id} className="card member">
                  <Avatar src={m.photo_url} alt={pick(m, 'name', lang)} />
                  <h3>{pick(m, 'name', lang)}</h3>
                  {pick(m, 'department', lang) && <p className="muted">{pick(m, 'department', lang)}</p>}
                </li>
              ))}
            </ul>
          )}
        </TableState>
      </div>
    </>
  )
}
