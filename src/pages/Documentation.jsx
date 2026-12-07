import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { TableState } from '../components/States.jsx'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'
import { mediaUrl } from '../services/content.js'

function DocCard({ doc }) {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(false)
  const url = mediaUrl(doc.file_url)
  const type = (doc.file_type || '').toLowerCase()
  const previewable = type === 'pdf' || type === 'image'
  return (
    <article className="card doc">
      <div className="doc__head">
        <span className="doc__type" dir="ltr">{type ? type.toUpperCase() : 'FILE'}</span>
        <div>
          <h2>{pick(doc, 'title', lang)}</h2>
          <p>{pick(doc, 'description', lang)}</p>
        </div>
      </div>
      <div className="doc__actions">
        {previewable && (
          <button type="button" className="btn btn--ghost btn--sm" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? t.hidePreview : t.preview}
          </button>
        )}
        <a className="btn btn--ghost btn--sm" href={url} target="_blank" rel="noopener noreferrer">{t.openNew}</a>
        {doc.allow_download && (
          <a className="btn btn--primary btn--sm" href={url} download>{t.download}</a>
        )}
      </div>
      {open && previewable && (
        <div className="doc__viewer">
          {type === 'pdf' ? (
            <>
              <iframe title={pick(doc, 'title', lang)} src={url} loading="lazy" />
              <p className="note">{t.pdfFallback}</p>
            </>
          ) : (
            <img src={url} alt={pick(doc, 'title', lang)} loading="lazy" decoding="async" />
          )}
        </div>
      )}
    </article>
  )
}

export default function Documentation() {
  const { t } = useLang()
  const table = useTable('documents')
  return (
    <>
      <PageHeader title={t.docsTitle} intro={t.docsIntro} path="/documentation" />
      <div className="container container--narrow page-body">
        <TableState table={table}>
          {(rows) => (
            <div className="stack">
              {rows.map((d) => (
                <DocCard key={d.id} doc={d} />
              ))}
            </div>
          )}
        </TableState>
      </div>
    </>
  )
}
