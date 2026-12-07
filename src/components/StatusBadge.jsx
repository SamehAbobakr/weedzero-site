import { useLang } from '../i18n/LanguageContext.jsx'

export default function StatusBadge({ status }) {
  const { t } = useLang()
  const key = ['implemented', 'in_progress', 'proposed'].includes(status) ? status : 'proposed'
  return <span className={`badge badge--${key}`}>{t.statuses[key]}</span>
}
