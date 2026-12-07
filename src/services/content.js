// Read-only content access. Uses Supabase PostgREST via fetch (no SDK needed).
// If Supabase env vars are missing, falls back to local demo JSON (src/data/demo) so the site is testable offline.
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '')
const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim()
const MEDIA_BASE = (import.meta.env.VITE_MEDIA_BASE_URL || '').trim().replace(/\/+$/, '')

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY)

const localFiles = import.meta.glob('../data/demo/*.json')
const cache = new Map()

function authHeaders() {
  // Legacy anon keys are JWTs; new publishable keys (sb_publishable_...) must only go in `apikey`.
  const headers = { apikey: SUPABASE_KEY }
  if (SUPABASE_KEY.startsWith('eyJ')) headers.Authorization = `Bearer ${SUPABASE_KEY}`
  return headers
}

async function fetchRemote(table) {
  const single = table === 'project_settings'
  const query = `select=*${single ? '' : '&is_visible=eq.true&order=sort_order.asc,id.asc'}`
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, { headers: authHeaders() })
  if (!res.ok) throw new Error(`Supabase ${table}: HTTP ${res.status}`)
  return res.json()
}

async function fetchLocal(table) {
  const loader = localFiles[`../data/demo/${table}.json`]
  const rows = loader ? (await loader()).default : []
  return rows.map((row, i) => ({ id: i + 1, sort_order: i, is_visible: true, ...row })).filter((r) => r.is_visible !== false)
}

export function loadTable(table) {
  if (!cache.has(table)) {
    const promise = isSupabaseConfigured ? fetchRemote(table) : fetchLocal(table)
    promise.catch(() => cache.delete(table)) // allow retry after a failure
    cache.set(table, promise)
  }
  return cache.get(table)
}

/** Accepts a full URL, a site-absolute path (/images/x.svg) or a bucket key (gallery/x.webp). */
export function mediaUrl(value) {
  if (!value) return ''
  if (/^(https?:)?\/\//i.test(value) || value.startsWith('/') || value.startsWith('data:')) return value
  return MEDIA_BASE ? `${MEDIA_BASE}/${value.replace(/^\/+/, '')}` : `/${value}`
}
