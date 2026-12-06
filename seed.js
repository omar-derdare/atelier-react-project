// Remplit la ressource MockAPI /atelier à partir de db.json (ids remappés, car MockAPI les génère).
import fs from 'fs'
const BASE = process.env.VITE_API_URL || 'https://6b14a44caa93651fbc35fa71.mockapi.io/atelier'
const db = JSON.parse(fs.readFileSync('db.json', 'utf8'))
const post = async (type, o) => {
  const { id, ...rest } = o
  const r = await fetch(BASE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...rest, type }) })
  if (!r.ok) throw new Error('POST ' + type + ' -> ' + r.status)
  return r.json()
}
const m = { c: {}, a: {}, p: {} }
for (const u of db.users) await post('user', u)
for (const c of db.clients) m.c[c.id] = (await post('client', c)).id
for (const p of db.pieces) m.p[p.id] = (await post('piece', p)).id
for (const a of db.appareils) m.a[a.id] = (await post('appareil', { ...a, clientId: m.c[a.clientId] })).id
for (const i of db.interventions) await post('intervention', { ...i, appareilId: m.a[i.appareilId], clientId: m.c[i.clientId], pieces: i.pieces.map((l) => ({ ...l, pieceId: m.p[l.pieceId] })) })
console.log('Données importées dans', BASE)
