// Une seule ressource MockAPI : /atelier. Le champ `type` distingue les entités.
export const BASE = import.meta.env.VITE_API_URL || 'https://6b14a44caa93651fbc35fa71.mockapi.io/atelier'
export async function api(path, opts = {}) {
  const res = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json' }, ...opts, body: opts.body && JSON.stringify(opts.body) })
  if (!res.ok) throw new Error('Erreur serveur (' + res.status + ')')
  return res.status === 204 ? null : res.json()
}
export const listByType = async (type) => (await api('?type=' + type)).filter((x) => x.type === type)
