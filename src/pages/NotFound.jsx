import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useLang()
  return (
    <section className="container notfound">
      <Seo title={t.notFoundTitle} path="/404" />
      <p className="notfound__code" dir="ltr" aria-hidden="true">404</p>
      <h1>{t.notFoundTitle}</h1>
      <p>{t.notFoundBody}</p>
      <Link className="btn btn--primary" to="/">{t.goHome}</Link>
    </section>
  )
}
