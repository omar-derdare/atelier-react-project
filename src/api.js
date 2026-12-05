const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'
export async function api(path, opts = {}) {
  const res = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json' }, ...opts, body: opts.body && JSON.stringify(opts.body) })
  if (!res.ok) throw new Error('Erreur serveur (' + res.status + ')')
  return res.status === 204 ? null : res.json()
}
