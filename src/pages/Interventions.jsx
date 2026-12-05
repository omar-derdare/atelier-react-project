import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import useLoad from '../hooks/useLoad'
import useFilters from '../hooks/useFilters'
import Async from '../components/Async'
import { appareils, clients, interventions, pieces } from '../store'
import { selectClients, selectFiltered } from '../store/selectors'
import { STATUTS, costOf } from '../rules'

export default function Interventions() {
  useLoad(interventions, clients, appareils, pieces)
  const d = useDispatch(), f = useFilters()
  const { status, error } = useSelector((s) => s.interventions)
  const list = useSelector((s) => selectFiltered(s, f.q, f.statut, f.client))
  const cl = useSelector(selectClients), pcs = useSelector((s) => s.pieces.items)
  const [form, setForm] = useState({ clientId: '', libelle: '', description: '', montantMO: 100 })
  const add = async () => {
    if (!form.clientId || !form.libelle) return
    const a = await d(appareils.create({ clientId: +form.clientId, libelle: form.libelle })).unwrap()
    await d(interventions.create({ appareilId: a.id, clientId: +form.clientId, description: form.description, statut: 'diagnostic', devisAccepte: false, paye: false, montantMO: +form.montantMO, pieces: [] }))
    setForm({ clientId: '', libelle: '', description: '', montantMO: 100 })
  }
  return (<>
    <h1 className="h3 mb-3">Interventions</h1>
    <div className="row g-2 mb-3">
      <div className="col-md-4"><input className="form-control" placeholder="Recherche…" value={f.q} onChange={(e) => f.set('q', e.target.value)} /></div>
      <div className="col-md-4"><select className="form-select" value={f.statut} onChange={(e) => f.set('statut', e.target.value)}><option value="">Tous statuts</option>{STATUTS.map((s) => <option key={s}>{s}</option>)}</select></div>
      <div className="col-md-4"><select className="form-select" value={f.client} onChange={(e) => f.set('client', e.target.value)}><option value="">Tous clients</option>{cl.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}</select></div>
    </div>
    <Async status={status} error={error} empty={!list.length}>
      <table className="table table-hover"><thead><tr><th>#</th><th>Description</th><th>Statut</th><th>Coût</th><th /></tr></thead>
        <tbody>{list.map((i) => <tr key={i.id}><td>{i.id}</td><td>{i.description}</td><td><span className="badge bg-info text-dark">{i.statut}</span></td><td>{costOf(i, pcs)} MAD</td><td><Link to={'/interventions/' + i.id}>Ouvrir</Link></td></tr>)}</tbody></table>
    </Async>
    <h2 className="h5 mt-4">Nouvelle intervention</h2>
    <div className="row g-2">
      <div className="col-md-3"><select className="form-select" value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })}><option value="">Client…</option>{cl.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}</select></div>
      <div className="col-md-3"><input className="form-control" placeholder="Appareil" value={form.libelle} onChange={(e) => setForm({ ...form, libelle: e.target.value })} /></div>
      <div className="col-md-4"><input className="form-control" placeholder="Panne" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
      <div className="col-md-2"><button className="btn btn-primary w-100" onClick={add}>Créer</button></div>
    </div></>)
}
