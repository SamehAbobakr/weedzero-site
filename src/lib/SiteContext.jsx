import { createContext, useContext, useMemo } from 'react'
import { useTable } from '../hooks/useTable.js'

const DEFAULTS = {
  project_name: 'WEEDZERO',
  project_name_accent_from: 4, // characters before this index render white, the rest in accent blue
  tagline_ar: '',
  tagline_en: 'AI-Powered Laser Weeding Robot',
  is_demo_data: false,
}

const SiteContext = createContext({ settings: DEFAULTS, status: 'loading' })

export function SiteProvider({ children }) {
  const { rows, status } = useTable('project_settings')
  const value = useMemo(() => ({ settings: { ...DEFAULTS, ...(rows[0] || {}) }, status }), [rows, status])
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export const useSite = () => useContext(SiteContext)
