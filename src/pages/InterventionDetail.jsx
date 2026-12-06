import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import useLoad from '../hooks/useLoad'
import Async from '../components/Async'
import { appareils, interventions, pieces } from '../store'
import { selectInterventionById, selectUser } from '../store/selectors'
import { STATUTS, canAdvance, canUsePiece, costOf } from '../rules'

export default function InterventionDetail() {
  useLoad(interventions, pieces, appareils)
  const { id } = useParams(), d = useDispatch(), nav = useNavigate()
  const { status, error } = useSelector((s) => s.interventions)
  const i = useSelector((s) => selectInterventionById(s, id)), pcs = useSelector((s) => s.pieces.items), { isAdmin } = useAuth()
  const [msg, setMsg] = useState(null), [pid, setPid] = useState('')
  const save = (patch) => d(interventions.update({ ...i, ...patch }))
  const next = STATUTS[STATUTS.indexOf(i?.statut) + 1]
  const advance = () => { const m = canAdvance(i, next); m ? setMsg(m) : (setMsg(null), save({ statut: next })) }
  const addPiece = async () => {
    const p = pcs.find((x) => String(x.id) === pid); if (!p) return
    const m = canUsePiece(p, 1); if (m) return setMsg(m)
    setMsg(null)
    await d(pieces.update({ ...p, stock: p.stock - 1 }))
    save({ pieces: [...i.pieces, { pieceId: p.id, qty: 1 }] })
  }
  const del = async () => { await d(interventions.remove(i.id)); nav('/interventions') }
  return (<Async status={status} error={error} empty={status === 'ok' && !i}>{i && <>
    <Link to="/interventions">← Retour</Link>
    <h1 className="h4 mt-2">Intervention #{i.id} — {i.description}</h1>
    <p>Statut : <b>{i.statut}</b> · Devis accepté : {i.devisAccepte ? 'oui' : 'non'} · Payé : {i.paye ? 'oui' : 'non'} · Coût : <b>{costOf(i, pcs)} MAD</b></p>
    {msg && <div className="alert alert-warning">{msg}</div>}
    <div className="d-flex gap-2 flex-wrap mb-3">
      {next && <button className="btn btn-primary" onClick={advance}>Passer à « {next} »</button>}
      {!i.devisAccepte && <button className="btn btn-outline-primary" onClick={() => save({ devisAccepte: true })}>Accepter le devis</button>}
      {isAdmin && !i.paye && <button className="btn btn-outline-success" onClick={() => save({ paye: true })}>Marquer payé</button>}
      {isAdmin && <button className="btn btn-outline-danger" onClick={del}>Supprimer</button>}
    </div>
    <div className="input-group" style={{ maxWidth: 420 }}>
      <select className="form-select" value={pid} onChange={(e) => setPid(e.target.value)}><option value="">Ajouter une pièce…</option>{pcs.map((p) => <option key={p.id} value={p.id}>{p.nom} (stock {p.stock})</option>)}</select>
      <button className="btn btn-secondary" onClick={addPiece}>Ajouter</button>
    </div></>}</Async>)
}
