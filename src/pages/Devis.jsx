import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import useLoad from '../hooks/useLoad'
import Async from '../components/Async'
import { devis, interventions, pieces } from '../store'
import { selectDevis, selectInterventions, selectPieces } from '../store/selectors'
import { canAcceptDevis, devisStatus, devisTotal, validateDevis } from '../rules'

export default function Devis() {
  useLoad(devis, interventions, pieces)
  const d = useDispatch(), { status, error } = useSelector((s) => s.devis)
  const list = useSelector(selectDevis), ii = useSelector(selectInterventions), pcs = useSelector(selectPieces)
  const [f, setF] = useState({ interventionId: '', pieceId: '', qty: 1, laborCost: 100 }), [msg, setMsg] = useState(null)
  const find = (arr, id) => arr.find((x) => String(x.id) === String(id))
  const create = async () => {
    const it = find(ii, f.interventionId)
    if (!it) return setMsg('Choisissez une intervention.')
    const dv = { interventionId: it.id, clientId: it.clientId, items: f.pieceId ? [{ pieceId: f.pieceId, qty: +f.qty }] : [], laborCost: +f.laborCost,
      status: 'En attente', createdAt: new Date().toISOString(), validUntil: new Date(Date.now() + 30 * 864e5).toISOString() }
    const m = validateDevis(dv); if (m) return setMsg(m)
    setMsg(null); await d(devis.create(dv))
  }
  const accept = async (dv) => {
    const m = canAcceptDevis(dv, pcs); if (m) return setMsg(m)
    setMsg(null)
    for (const l of dv.items) { const p = find(pcs, l.pieceId); await d(pieces.update({ ...p, stock: p.stock - l.qty })) }
    await d(devis.update({ ...dv, status: 'Accepté' }))
    const it = find(ii, dv.interventionId); if (it) await d(interventions.update({ ...it, devisAccepte: true }))
  }
  return (<><h1 className="h3 mb-3">Devis</h1>
    {msg && <div className="alert alert-warning" role="alert">{msg}</div>}
    <Async status={status} error={error} empty={!list.length}>
      <table className="table"><thead><tr><th>#</th><th>Intervention</th><th>Total</th><th>Statut</th><th>Valide jusqu’au</th><th /></tr></thead>
        <tbody>{list.map((x) => <tr key={x.id}><td>{x.id}</td><td>#{x.interventionId}</td><td>{devisTotal(x, pcs)} MAD</td><td><span className="badge bg-info text-dark">{devisStatus(x)}</span></td>
          <td>{new Date(x.validUntil).toLocaleDateString('fr-FR')}</td>
          <td className="text-end">{devisStatus(x) === 'En attente' && <><button className="btn btn-sm btn-outline-success me-1" onClick={() => accept(x)}>Accepter</button><button className="btn btn-sm btn-outline-danger" onClick={() => d(devis.update({ ...x, status: 'Refusé' }))}>Refuser</button></>}</td></tr>)}</tbody></table></Async>
    <h2 className="h5 mt-4">Nouveau devis</h2>
    <div className="row g-2">
      <div className="col-12 col-md-3"><select className="form-select" value={f.interventionId} onChange={(e) => setF({ ...f, interventionId: e.target.value })}><option value="">Intervention…</option>{ii.map((i) => <option key={i.id} value={i.id}>#{i.id} {i.description}</option>)}</select></div>
      <div className="col-12 col-md-3"><select className="form-select" value={f.pieceId} onChange={(e) => setF({ ...f, pieceId: e.target.value })}><option value="">Sans pièce</option>{pcs.map((p) => <option key={p.id} value={p.id}>{p.nom} (stock {p.stock})</option>)}</select></div>
      <div className="col-6 col-md-2"><input className="form-control" type="number" aria-label="Quantité" value={f.qty} onChange={(e) => setF({ ...f, qty: e.target.value })} /></div>
      <div className="col-6 col-md-2"><input className="form-control" type="number" aria-label="Main d'œuvre" value={f.laborCost} onChange={(e) => setF({ ...f, laborCost: e.target.value })} /></div>
      <div className="col-12 col-md-2"><button className="btn btn-primary w-100" onClick={create}>Créer</button></div>
    </div></>)
}
