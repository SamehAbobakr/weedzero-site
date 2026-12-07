import { useCallback, useEffect, useState } from 'react'
import { loadTable } from '../services/content.js'

/** Loads a content table. status: 'loading' | 'ready' | 'error' */
export function useTable(table) {
  const [state, setState] = useState({ status: 'loading', rows: [], error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    setState((s) => ({ ...s, status: 'loading' }))
    loadTable(table)
      .then((rows) => alive && setState({ status: 'ready', rows: Array.isArray(rows) ? rows : [], error: null }))
      .catch((error) => alive && setState({ status: 'error', rows: [], error }))
    return () => {
      alive = false
    }
  }, [table, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...state, retry }
}
