import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useSite } from '../lib/SiteContext.jsx'
import { pick } from '../lib/localize.js'
import { mediaUrl } from '../services/content.js'
import Modal from '../components/Modal.jsx'

export default function Hero() {
  const { t, lang } = useLang()
  const { settings } = useSite()
  const [video, setVideo] = useState(false)
  const real = mediaUrl(settings.hero_image_url)
  const image = real || '/images/concept/hero.svg'
  const videoUrl = mediaUrl(settings.hero_video_url)

  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <h1 className="hero__title">
            {settings.project_name}
          </h1>
          <p className="hero__sub">{settings.tagline_en}</p>
          <p className="hero__desc">{pick(settings, 'description', lang)}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#overview">{t.explore}</a>
            {videoUrl && (
              <button type="button" className="btn btn--ghost" onClick={() => setVideo(true)}>
                {t.watchVideo}
              </button>
            )}
          </div>
        </div>
        <figure className="hero__visual frame">
          <img src={image} alt="" width="800" height="600" fetchpriority="high" decoding="async" />
          {!real && <figcaption className="concept-note">{t.concept}</figcaption>}
        </figure>
      </div>
      {video && (
        <Modal onClose={() => setVideo(false)} label={t.watchVideo} wide>
          <video className="modal__video" src={videoUrl} controls autoPlay={false} preload="metadata" playsInline />
        </Modal>
      )}
    </section>
  )
}
