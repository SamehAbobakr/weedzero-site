import { useLang } from '../i18n/LanguageContext.jsx'

export function LoadingBlock() {
  const { t } = useLang()
  return (
    <div className="state state--loading" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{t.loading}</span>
    </div>
  )
}

export function ErrorBlock({ onRetry }) {
  const { t } = useLang()
  return (
    <div className="state state--error" role="alert">
      <h2>{t.errorTitle}</h2>
      <p>{t.errorBody}</p>
      {onRetry && (
        <button type="button" className="btn btn--ghost" onClick={onRetry}>
          {t.retry}
        </button>
      )}
    </div>
  )
}

export function EmptyBlock() {
  const { t } = useLang()
  return (
    <div className="state state--empty">
      <h2>{t.emptyTitle}</h2>
      <p>{t.emptyBody}</p>
    </div>
  )
}

/** Handles loading / error / empty for a useTable() result; renders children(rows) when ready. */
export function TableState({ table, children }) {
  if (table.status === 'loading') return <LoadingBlock />
  if (table.status === 'error') return <ErrorBlock onRetry={table.retry} />
  if (!table.rows.length) return <EmptyBlock />
  return children(table.rows)
}
