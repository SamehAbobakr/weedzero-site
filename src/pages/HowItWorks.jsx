import { useRef, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import AudioPlayer from '../components/AudioPlayer.jsx'
import { TableState } from '../components/States.jsx'
import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'
import { mediaUrl } from '../services/content.js'

function Stages({ rows }) {
  const { t, lang } = useLang()
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const step = rows[active] || rows[0]
  const n = step.step_number || active + 1
  const art = mediaUrl(step.image_url) || `/images/concept/step-${n}.svg`
  const isConcept = !step.image_url || step.is_concept_image

  const onKey = (e) => {
    const forward = e.key === 'ArrowDown' || e.key === (document.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight')
    const back = e.key === 'ArrowUp' || e.key === (document.dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft')
    if (!forward && !back) return
    e.preventDefault()
    const next = (active + (forward ? 1 : -1) + rows.length) % rows.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="stages">
      <div className="stages__tabs" role="tablist" aria-label={t.steps} onKeyDown={onKey}>
        {rows.map((r, i) => (
          <button
            key={r.id}
            ref={(el) => (tabs.current[i] = el)}
            type="button"
            role="tab"
            id={`stage-tab-${i}`}
            aria-selected={i === active}
            aria-controls="stage-panel"
            tabIndex={i === active ? 0 : -1}
            className={`stage-tab ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="stage-tab__n" dir="ltr">{r.step_number || i + 1}</span>
            <span>{pick(r, 'title', lang)}</span>
          </button>
        ))}
      </div>
      <div className="stages__panel" role="tabpanel" id="stage-panel" aria-labelledby={`stage-tab-${active}`} key={step.id}>
        <figure className="frame">
          <img src={art} alt={pick(step, 'title', lang)} width="800" height="600" loading="lazy" decoding="async" />
          {isConcept && <figcaption className="concept-note">{t.concept}</figcaption>}
        </figure>
        <div className="stages__text">
          <h2>
            <span className="muted">{t.stepWord} {n}</span> {pick(step, 'title', lang)}
          </h2>
          <p>{pick(step, 'description', lang)}</p>
          <AudioPlayer src={step.audio_url} />
        </div>
      </div>
    </div>
  )
}

export default function HowItWorks() {
  const { t } = useLang()
  const table = useTable('workflow_steps')
  return (
    <>
      <PageHeader title={t.howTitle} intro={t.howIntro} path="/how-it-works" />
      <div className="container page-body">
        <TableState table={table}>{(rows) => <Stages rows={rows} />}</TableState>
        <p className="note">{t.howNote}</p>
      </div>
    </>
  )
}
