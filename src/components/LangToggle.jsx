import { useLang } from '../i18n/LanguageContext.jsx'

export default function LangToggle({ className = '' }) {
  const { t, toggle, lang } = useLang()
  return (
    <button type="button" className={`btn btn--ghost btn--sm ${className}`} onClick={toggle} aria-label={t.switchLabel} lang={lang === 'ar' ? 'en' : 'ar'}>
      {t.switchTo}
    </button>
  )
}
