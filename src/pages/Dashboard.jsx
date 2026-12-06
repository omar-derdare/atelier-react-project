import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import useLoad from '../hooks/useLoad'
import useAuth from '../hooks/useAuth'
import Async from '../components/Async'
import { appareils, clients, devis, interventions, pieces } from '../store'
import { selectAppareils, selectOverview, selectPieces } from '../store/selectors'
import { STATUTS } from '../rules'

const Panel = ({ icon, title, className = '', action, children }) => (
  <section className={'panel ' + className}>
    <div className="panel-head"><span className="panel-ico" aria-hidden="true">{icon}</span><h2>{title}</h2>{action}</div>{children}
  </section>)

function Gauge({ pct }) {
  return (<svg viewBox="0 0 200 150" className="gauge" role="img" aria-label={pct + '% de réparations terminées'}>
    <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#22e58f" /><stop offset="1" stopColor="#8b6cff" /></linearGradient></defs>
    <path d="M30 130 A80 80 0 1 1 170 130" pathLength="100" fill="none" strokeWidth="12" strokeLinecap="round" className="gauge-track" />
    <path d="M30 130 A80 80 0 1 1 170 130" pathLength="100" fill="none" stroke="url(#g)" strokeWidth="12" strokeLinecap="round" strokeDasharray={pct + ' 100'} className="gauge-arc" />
    <text x="100" y="92" textAnchor="middle" className="gauge-num">{pct}%</text>
    <text x="100" y="114" textAnchor="middle" className="gauge-sub">réparations terminées</text></svg>)
}

export default function Dashboard() {
  useLoad(interventions, pieces, appareils, clients, devis)
  const d = useDispatch(), { isAdmin } = useAuth(), [showStock, setShowStock] = useState(true)
  const { status, error } = useSelector((s) => s.interventions)
  const k = useSelector(selectOverview), pcs = useSelector(selectPieces), apps = useSelector(selectAppareils)
  const label = (i) => apps.find((a) => String(a.id) === String(i.appareilId))?.libelle ?? 'Appareil'
  const low = pcs.filter((p) => p.stock <= 2), max = Math.max(1, ...Object.values(k.parStatut))
  const refresh = () => [interventions, pieces, appareils, clients, devis].forEach((s) => d(s.fetchAll()))
  const kpis = [['👥', 'Clients', k.clients], ['📱', 'Appareils', k.appareils], ['🛠', 'En cours', k.enCours], ['💰', 'CA encaissé', k.chiffreAffaires + ' MAD'], ['🧾', 'Devis en attente', k.devisAttente], ['📦', 'Stock bas', k.stockBas]]
  const links = [['/interventions', '🛠', 'Interventions'], ['/clients', '👥', 'Clients'], ['/pieces', '⚙', 'Pièces'], ['/interventions?statut=reparation', '🔧', 'En réparation'], ...(isAdmin ? [['/devis', '🧾', 'Devis']] : [])]
  return (<>
    <div className="dash-head"><div><h1>Tableau de bord</h1><p>Suivez l’activité de l’atelier en temps réel</p></div>
      <button className="btn btn-outline-light" onClick={refresh}>↻ Actualiser</button></div>
    <Async status={status} error={error}><div className="dash2">
      <Panel icon="📊" title="Indicateurs clés" className="span2">
        <div className="kpis">{kpis.map(([ic, t, v]) => <div className="kpi glass-in" key={t}><span aria-hidden="true">{ic}</span><b>{v}</b><small>{t}</small></div>)}</div>
      </Panel>
      <Panel icon="🎯" title="Avancement des réparations">
        <Gauge pct={k.taux} />
        <div className="status-row glass-in">{STATUTS.map((s) => <span key={s} className="st" title={s}>{s[0].toUpperCase()}<small>{k.parStatut[s]}</small></span>)}</div>
      </Panel>
      <Panel icon="📈" title="Répartition par statut">
        {STATUTS.map((s) => <div key={s} className="bar-row"><span>{s}</span><div className="bar"><i style={{ width: (k.parStatut[s] / max) * 100 + '%' }} /></div><b>{k.parStatut[s]}</b></div>)}
      </Panel>
      <Panel icon="🕘" title="Interventions récentes">
        {k.recentes.length ? k.recentes.map((i) => <Link key={i.id} to={'/interventions/' + i.id} className="recent glass-in"><span>{label(i)} · {i.description}</span><span className="badge bg-primary">{i.statut}</span></Link>) : <div className="opacity-75">Aucune intervention.</div>}
      </Panel>
      <Panel icon="💳" title="Encaissement et stock" action={<div className="form-check form-switch m-0"><input className="form-check-input" type="checkbox" role="switch" id="sw" checked={showStock} onChange={() => setShowStock(!showStock)} aria-label="Afficher les alertes de stock" /></div>}>
        <div className="ring"><b>{k.aEncaisser}</b><small>MAD</small></div>
        <div className="small text-center opacity-75 mb-2">À encaisser</div>
        {showStock && (low.length ? low.slice(0, 4).map((p) => <div key={p.id} className="d-flex justify-content-between small py-1"><span>⚠ {p.nom}</span><b className="text-warning">{p.stock}</b></div>) : <div className="small opacity-75 text-center">Stock suffisant ✔</div>)}
      </Panel>
      <Panel icon="⚡" title="Accès rapides" className="span2"><div className="quick">{links.map(([to, ic, t]) => <Link key={to} to={to} className="glass-in"><span aria-hidden="true">{ic}</span>{t}</Link>)}</div></Panel>
    </div></Async></>)
}
