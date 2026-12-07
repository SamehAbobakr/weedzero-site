import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Media from '../components/Media.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { TableState } from '../components/States.jsx'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'

const ORDER = ['components', 'development', 'team', 'testing', 'videos']

function Grid({ rows }) {
  const { t, lang } = useLang()
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState(null)
  const cats = useMemo(() => ORDER.filter((c) => rows.some((r) => r.category === c)), [rows])
  const shown = cat === 'all' ? rows : rows.filter((r) => r.category === cat)
  return (
    <>
      <div className="chips" role="group" aria-label={t.galleryTitle}>
        {['all', ...cats].map((c) => (
          <button key={c} type="button" className={`chip ${cat === c ? 'is-active' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c === 'all' ? t.all : t.cats[c]}
          </button>
        ))}
      </div>
      <ul className="gallery">
        {shown.map((r, i) => {
          const isVideo = r.media_type === 'video'
          const cap = pick(r, 'caption', lang)
          return (
            <li key={r.id}>
              <button type="button" className="gallery__item" onClick={() => setOpen(i)} aria-label={`${isVideo ? t.play : t.openMedia}: ${cap}`}>
                <Media src={isVideo ? r.thumbnail_url : r.thumbnail_url || r.url} alt={cap} ratio="4 / 3" />
                {isVideo && (
                  <span className="gallery__play" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                  </span>
                )}
                {r.is_concept_image && <span className="gallery__tag">{t.concept}</span>}
                {cap && <span className="gallery__cap">{cap}</span>}
              </button>
            </li>
          )
        })}
      </ul>
      {open != null && <Lightbox items={shown} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  )
}

export default function Gallery() {
  const { t } = useLang()
  const table = useTable('gallery_items')
  return (
    <>
      <PageHeader title={t.galleryTitle} intro={t.galleryIntro} path="/gallery" />
      <div className="container page-body">
        <TableState table={table}>{(rows) => <Grid rows={rows} />}</TableState>
      </div>
    </>
  )
}
