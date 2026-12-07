import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Media from '../components/Media.jsx'
import Modal from '../components/Modal.jsx'
import AudioPlayer from '../components/AudioPlayer.jsx'
import { TableState } from '../components/States.jsx'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'

const imagesOf = (row) => (Array.isArray(row.images) ? row.images.filter(Boolean) : [])

function Detail({ row, onClose }) {
  const { t, lang } = useLang()
  const imgs = imagesOf(row)
  const [i, setI] = useState(0)
  const specs = Array.isArray(row.specs) ? row.specs : []
  const extra = pick(row, 'extra', lang)
  return (
    <Modal onClose={onClose} label={pick(row, 'name', lang)} wide>
      <div className="detail">
        <div className="detail__media">
          {imgs.length > 0 ? (
            <>
              <figure className="frame">
                <Media src={imgs[i]} alt={pick(row, 'name', lang)} ratio="4 / 3" />
                {row.is_concept_image && <figcaption className="concept-note">{t.concept}</figcaption>}
              </figure>
              {imgs.length > 1 && (
                <div className="thumbs" role="group" aria-label={t.images}>
                  {imgs.map((u, k) => (
                    <button key={u + k} type="button" className={k === i ? 'is-active' : ''} onClick={() => setI(k)} aria-label={`${t.images} ${k + 1}`} aria-pressed={k === i}>
                      <Media src={u} alt="" ratio="1 / 1" />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : null}
        </div>
        <div className="detail__text">
          <h2>{pick(row, 'name', lang)}</h2>
          {row.model && (
            <p className="muted">
              {t.model}: <span dir="ltr">{row.model}</span>
            </p>
          )}
          <p>{pick(row, 'description', lang)}</p>
          {specs.length > 0 && (
            <>
              <h3>{t.specs}</h3>
              <dl className="specs">
                {specs.map((s, k) => (
                  <div key={k}>
                    <dt>{pick(s, 'label', lang)}</dt>
                    <dd>{s.value_ar || s.value_en ? pick(s, 'value', lang) : s.value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {extra && (
            <>
              <h3>{t.more}</h3>
              <p>{extra}</p>
            </>
          )}
          <AudioPlayer src={row.audio_url} />
        </div>
      </div>
    </Modal>
  )
}

export default function Components() {
  const { t, lang } = useLang()
  const table = useTable('components')
  const [openId, setOpenId] = useState(null)
  return (
    <>
      <PageHeader title={t.componentsTitle} intro={t.componentsIntro} path="/components" />
      <div className="container page-body">
        <TableState table={table}>
          {(rows) => (
            <>
              <div className="grid grid--cards">
                {rows.map((r) => (
                  <button key={r.id} type="button" className="card card--click" onClick={() => setOpenId(r.id)} aria-haspopup="dialog">
                    {imagesOf(r)[0] && <Media src={imagesOf(r)[0]} alt="" ratio="4 / 3" />}
                    <span className="card__body">
                      <strong>{pick(r, 'name', lang)}</strong>
                      {r.model && <span className="muted" dir="ltr">{r.model}</span>}
                      <span className="card__text">{pick(r, 'summary', lang) || pick(r, 'description', lang)}</span>
                      <span className="link">{t.viewDetails}</span>
                    </span>
                  </button>
                ))}
              </div>
              {openId && <Detail row={rows.find((r) => r.id === openId)} onClose={() => setOpenId(null)} />}
            </>
          )}
        </TableState>
      </div>
    </>
  )
}
