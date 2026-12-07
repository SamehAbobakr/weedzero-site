import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { UI } from './ui.js'

const STORAGE_KEY = 'wz-lang'
const LanguageContext = createContext(null)

function readStored() {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'en' || v === 'ar' ? v : 'ar' // Arabic is the default
  } catch {
    return 'ar'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readStored)

  useEffect(() => {
    const el = document.documentElement
    el.lang = lang
    el.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage may be blocked; the choice just won't persist */
    }
  }, [lang])

  const toggle = useCallback(() => setLangState((l) => (l === 'ar' ? 'en' : 'ar')), [])
  const value = useMemo(() => ({ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', toggle, t: UI[lang] }), [lang, toggle])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLang = () => useContext(LanguageContext)
