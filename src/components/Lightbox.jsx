import { useCallback, useEffect, useRef } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'
import { mediaUrl } from '../services/content.js'

/** Full-screen viewer for gallery images and videos with keyboard + swipe navigation. */
export default function Lightbox({ items, index, onIndex, onClose }) {
  const { t, lang, dir } = useLang()
  const item = items[index]
  const box = useRef(null)
  const touchX = useRef(null)
  const count = items.length

  const go = useCallback((step) => onIndex((index + step + count) % count), [index, count, onIndex])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    const previous = document.activeElement
    document.body.style.overflow = 'hidden'
    box.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      previous?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // Arrow keys follow the visual direction in RTL.
      if (e.key === 'ArrowRight') go(dir === 'rtl' ? -1 : 1)
      if (e.key === 'ArrowLeft') go(dir === 'rtl' ? 1 : -1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [go, onClose, dir])

  if (!item) return null
  const caption = pick(item, 'caption', lang)
  const src = mediaUrl(item.url)

  return (
    <div
      className="lightbox"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
      }}
    >
      <div ref={box} className="lightbox__box" role="dialog" aria-modal="true" aria-label={caption || t.galleryTitle} tabIndex={-1}>
        <button type="button" className="icon-btn lightbox__close" onClick={onClose} aria-label={t.close}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        {count > 1 && (
          <>
            <button type="button" className="icon-btn lightbox__nav lightbox__nav--left" onClick={() => go(dir === 'rtl' ? 1 : -1)} aria-label={dir === 'rtl' ? t.next : t.prev}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" className="icon-btn lightbox__nav lightbox__nav--right" onClick={() => go(dir === 'rtl' ? -1 : 1)} aria-label={dir === 'rtl' ? t.prev : t.next}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </>
        )}
        <figure className="lightbox__figure">
          {item.media_type === 'video' ? (
            <video key={src} src={src} poster={mediaUrl(item.thumbnail_url) || undefined} controls preload="metadata" playsInline />
          ) : (
            <img key={src} src={src} alt={caption} decoding="async" />
          )}
          <figcaption>
            {caption && <span>{caption}</span>}
            <span className="lightbox__count" dir="ltr">{index + 1} / {count}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
