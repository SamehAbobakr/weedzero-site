import { Link } from 'react-router-dom'
import { useSite } from '../lib/SiteContext.jsx'

/** Text wordmark only. The name comes from project_settings so renaming never needs a code change. */
export default function Logo({ asLink = true }) {
  const { settings } = useSite()
  const name = settings.project_name
  const cut = Math.min(Math.max(Number(settings.project_name_accent_from) || 0, 0), name.length)
  const mark = (
    <span className="wordmark" dir="ltr" aria-label={name}>
      <span className="wordmark__a">{name.slice(0, cut)}</span>
      <span className="wordmark__b">{name.slice(cut)}</span>
    </span>
  )
  return asLink ? (
    <Link to="/" className="logo" aria-label={name}>
      {mark}
    </Link>
  ) : (
    mark
  )
}
