import { useTable } from '../hooks/useTable.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pick } from '../lib/localize.js'
import Reveal from '../components/Reveal.jsx'

export default function FaqSection() {
  const { t, lang } = useLang()
  const { rows } = useTable('faqs')
  if (!rows.length) return null
  return (
    <Reveal as="section" className="section section--alt">
      <div className="container container--narrow">
        <h2 className="section__title">{t.faq}</h2>
        <div className="faq">
          {rows.map((r) => (
            <details key={r.id}>
              <summary>{pick(r, 'question', lang)}</summary>
              <p>{pick(r, 'answer', lang)}</p>
            </details>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
