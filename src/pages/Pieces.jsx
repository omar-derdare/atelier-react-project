import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import useLoad from '../hooks/useLoad'
import useAuth from '../hooks/useAuth'
import useDebounce from '../hooks/useDebounce'
import Async from '../components/Async'
import { interventions, pieces } from '../store'
import { selectInterventions, selectPiecesSearch } from '../store/selectors'
import { canDeletePiece, validatePiece } from '../rules'

const EMPTY = { nom: '', stock: 0, prix: 0 }

export default function Pieces() {
  useLoad(pieces, interventions)
  const d = useDispatch(), { isAdmin } = useAuth()
  const { status, error } = useSelector((s) => s.pieces)
  const [q, setQ] = useState(''), search = useDebounce(q, 300)
  const list = useSelector((s) => selectPiecesSearch(s, search)), ii = useSelector(selectInterventions)
  const [form, setForm] = useState(EMPTY), [msg, setMsg] = useState(null)
  const submit = async () => {
    const p = { ...form, stock: +form.stock, prix: +form.prix }
    const m = !p.nom ? 'Le nom est obligatoire.' : validatePiece(p)
    if (m) return setMsg(m)
    setMsg(null); await d(p.id ? pieces.update(p) : pieces.create(p)); setForm(EMPTY)
  }
  const del = (p) => { const m = canDeletePiece(p.id, ii); m ? setMsg(m) : (setMsg(null), d(pieces.remove(p.id))) }
  return (<><h1 className="h3 mb-3">Pièces détachées</h1>
    <input className="form-control mb-3" aria-label="Recherche" placeholder="Rechercher une pièce…" value={q} onChange={(e) => setQ(e.target.value)} />
    {msg && <div className="alert alert-warning" role="alert">{msg}</div>}
    <Async status={status} error={error} empty={!list.length}>
      <table className="table"><thead><tr><th>Pièce</th><th>Stock</th><th>Prix</th>{isAdmin && <th />}</tr></thead>
        <tbody>{list.map((p) => <tr key={p.id}><td>{p.nom}</td><td className={p.stock <= 2 ? 'text-danger fw-bold' : ''}>{p.stock}</td><td>{p.prix} MAD</td>
          {isAdmin && <td className="text-end"><button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setForm(p)}>Modifier</button><button className="btn btn-sm btn-outline-danger" onClick={() => del(p)}>Supprimer</button></td>}</tr>)}</tbody></table></Async>
    {isAdmin && <div className="row g-2"><div className="col-12 col-md-5"><input className="form-control" placeholder="Nom" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} /></div>
      <div className="col-6 col-md-2"><input className="form-control" type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></div>
      <div className="col-6 col-md-2"><input className="form-control" type="number" placeholder="Prix" value={form.prix} onChange={(e) => setForm({ ...form, prix: e.target.value })} /></div>
      <div className="col-12 col-md-3"><button className="btn btn-primary w-100" onClick={submit}>{form.id ? 'Enregistrer' : 'Ajouter'}</button></div></div>}</>)
}
