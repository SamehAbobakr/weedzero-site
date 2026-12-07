import { mediaUrl } from '../services/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'

/** Optional narration. Renders nothing without a URL; never preloads or autoplays. */
export default function AudioPlayer({ src }) {
  const { t } = useLang()
  const url = mediaUrl(src)
  if (!url) return null
  return (
    <div className="audio">
      <span className="audio__label">{t.listen}</span>
      <audio controls preload="none" src={url} aria-label={t.listen} />
    </div>
  )
}
