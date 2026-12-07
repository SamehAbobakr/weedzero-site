import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import LangToggle from './LangToggle.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useSite } from '../lib/SiteContext.jsx'
import { pick } from '../lib/localize.js'
import { ROUTES } from '../data/routes.js'

export default function Footer() {
  const { t, lang } = useLang()
  const { settings } = useSite()
  const uni = [pick(settings, 'university', lang), pick(settings, 'college', lang)].filter(Boolean)
  const desc = pick(settings, 'tagline', lang)
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          {desc && <p className="footer__desc">{desc}</p>}
          {uni.length > 0 && <p className="footer__uni">{uni.join(' — ')}</p>}
        </div>
        <nav aria-label={t.footerPages}>
          <h2 className="footer__title">{t.footerPages}</h2>
          <ul>
            {ROUTES.map((r) => (
              <li key={r.path}>
                <Link to={r.path}>{t.nav[r.key]}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="footer__title">{t.footerLang}</h2>
          <LangToggle />
        </div>
      </div>
      <div className="container footer__bar">
        <span>{t.graduation}</span>
        <span>{t.developedBy}</span>
      </div>
    </footer>
  )
}
