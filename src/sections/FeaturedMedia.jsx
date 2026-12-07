import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'
import { mediaUrl } from '../services/content.js'
import Media from '../components/Media.jsx'
import Reveal from '../components/Reveal.jsx'

export default function FeaturedMedia() {
  const { t, lang } = useLang()
  const { rows } = useTable('featured_media')
  if (!rows.length) return null
  return (
    <Reveal as="section" className="section">
      <div className="container">
        <h2 className="section__title">{t.featured}</h2>
        <div className="featured">
          {rows.map((r) => (
            <figure key={r.id} className="frame">
              {r.media_type === 'video' ? (
                <video src={mediaUrl(r.media_url)} poster={mediaUrl(r.poster_url) || undefined} controls preload="none" playsInline />
              ) : (
                <Media src={r.media_url} alt={pick(r, 'title', lang)} ratio="16 / 9" />
              )}
              <figcaption>
                <strong>{pick(r, 'title', lang)}</strong>
                <span>{pick(r, 'description', lang)}</span>
                {r.is_concept_image && <em className="concept-note">{t.concept}</em>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
