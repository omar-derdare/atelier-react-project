import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import useLoad from '../hooks/useLoad'
import useAuth from '../hooks/useAuth'
import SearchBox from '../components/SearchBox'
import useFilters from '../hooks/useFilters'
import Async from '../components/Async'
import { appareils, clients } from '../store'
import { selectAppareils, selectClients, selectUser } from '../store/selectors'
import { canDeleteClient } from '../rules'

export default function Clients() {
  useLoad(clients, appareils)
  const d = useDispatch(), f = useFilters(), { isAdmin } = useAuth()
  const { status, error } = useSelector((s) => s.clients)
  const all = useSelector(selectClients), apps = useSelector(selectAppareils)
  const list = all.filter((c) => (c.nom + c.tel).toLowerCase().includes(f.q.toLowerCase()))
  const [form, setForm] = useState({ nom: '', tel: '' }), [msg, setMsg] = useState(null)
  const submit = async () => { if (form.nom) { await d(form.id ? clients.update(form) : clients.create(form)); setForm({ nom: '', tel: '' }) } }
  const del = (c) => { const m = canDeleteClient(c.id, apps); m ? setMsg(m) : (setMsg(null), d(clients.remove(c.id))) }
  return (<><h1 className="h3 mb-3">Clients</h1>
    <div className="mb-3"><SearchBox value={f.q} onChange={(v) => f.set('q', v)} /></div>
    {msg && <div className="alert alert-warning">{msg}</div>}
    <Async status={status} error={error} empty={!list.length}>
      <table className="table"><tbody>{list.map((c) => <tr key={c.id}><td>{c.nom}</td><td>{c.tel}</td><td className="text-end">
        <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setForm(c)}>Modifier</button>
        {isAdmin && <button className="btn btn-sm btn-outline-danger" onClick={() => del(c)}>Supprimer</button>}</td></tr>)}</tbody></table></Async>
    <div className="row g-2"><div className="col-md-5"><input className="form-control" placeholder="Nom" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} /></div>
      <div className="col-md-4"><input className="form-control" placeholder="Téléphone" value={form.tel} onChange={(e) => setForm({ ...form, tel: e.target.value })} /></div>
      <div className="col-md-3"><button className="btn btn-primary w-100" onClick={submit}>{form.id ? 'Enregistrer' : 'Ajouter'}</button></div></div></>)
}
