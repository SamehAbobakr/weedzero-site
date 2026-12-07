import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Breadcrumbs({ current }) {
  const { t } = useLang()
  return (
    <nav className="crumbs" aria-label={t.breadcrumb}>
      <ol>
        <li>
          <Link to="/">{t.nav.home}</Link>
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  )
}
