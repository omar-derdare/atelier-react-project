import logo from "../assets/logo.svg"
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import useLoad from '../hooks/useLoad'
import Async from '../components/Async'
import { appareils, interventions, pieces } from '../store'
import { selectAppareils, selectPieces, selectStats } from '../store/selectors'
import { STATUTS } from '../rules'

function Gauge({ pct }) {
  return (<svg viewBox="0 0 200 150" className="gauge">
    <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#22e58f" /><stop offset="1" stopColor="#8b6cff" /></linearGradient></defs>
    <path d="M30 130 A80 80 0 1 1 170 130" pathLength="100" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="12" strokeLinecap="round" />
    <path d="M30 130 A80 80 0 1 1 170 130" pathLength="100" fill="none" stroke="url(#g)" strokeWidth="12" strokeLinecap="round" strokeDasharray={pct + ' 100'} className="gauge-arc" />
    <text x="100" y="92" textAnchor="middle" className="gauge-num">{pct}%</text>
    <text x="100" y="114" textAnchor="middle" className="gauge-sub">réparations terminées</text></svg>)
}

export default function Dashboard() {
  useLoad(interventions, pieces, appareils)
  const { status, error } = useSelector((s) => s.interventions)
  const k = useSelector(selectStats), pcs = useSelector(selectPieces), apps = useSelector(selectAppareils)
  const last = k.recentes[0], label = (i) => apps.find((a) => String(a.id) === String(i.appareilId))?.libelle ?? 'Appareil'
  const low = pcs.filter((p) => p.stock <= 2), max = Math.max(1, ...Object.values(k.parStatut))
  const mini = [['🛠', 'En cours', k.enCours], ['💰', 'CA encaissé', k.chiffreAffaires + ' MAD'], ['⏳', 'À encaisser', k.aEncaisser + ' MAD'], ['📦', 'Stock bas', k.stockBas]]
  return (<Async status={status} error={error}>
    <div className="dash">
      <section className="glass hero">
        <img src={logo} alt="" width="84" className="mb-2" />
        <h2 className="h5 mb-0">Atelier de réparation</h2><div className="small opacity-75 mb-2">Édition Pro · {Object.values(k.parStatut).reduce((a, b) => a + b, 0)} interventions</div>
        <Gauge pct={k.taux} />
        <div className="mini-grid">{mini.map(([ic, t, v]) => <div className="mini glass-in" key={t}><div className="fw-bold">{ic} {v}</div><div className="small opacity-75">{t}</div></div>)}</div>
        <div className="status-row glass-in">{STATUTS.map((s) => <span key={s} className={'st' + (last?.statut === s ? ' on' : '')} title={s}>{s[0].toUpperCase()}<small>{k.parStatut[s]}</small></span>)}</div>
      </section>
      <section className="glass tile">
        <div className="small opacity-75">Dernière intervention</div>
        {last ? <><div className="h5 mb-0">{last.description || 'Sans description'}</div><div className="small opacity-75 mb-2">{label(last)}</div>
          <div className="progress" style={{ height: 6 }}><div className="progress-bar" style={{ width: ((STATUTS.indexOf(last.statut) + 1) / STATUTS.length) * 100 + '%' }} /></div>
          <Link to={'/interventions/' + last.id} className="small">Ouvrir · {last.statut}</Link></> : <div>Aucune intervention</div>}
      </section>
      <section className="glass tile ring-tile">
        <div><div className="h6">Encaissement</div><div className="small opacity-75">Reste à encaisser</div></div>
        <div className="ring"><b>{k.aEncaisser}</b><small>MAD</small></div>
      </section>
      <section className="glass tile">
        <div className="h6">Rapport de stock</div>
        {low.length ? low.slice(0, 3).map((p) => <div key={p.id} className="d-flex justify-content-between small py-1"><span>⚙ {p.nom}</span><b className="text-danger">{p.stock}</b></div>) : <div className="small opacity-75">Stock suffisant ✔</div>}
      </section>
      <section className="glass tile tall">
        <div className="h6">Interventions récentes</div>
        {k.recentes.map((i) => <Link key={i.id} to={'/interventions/' + i.id} className="recent glass-in"><span>{label(i)}</span><span className="badge bg-primary">{i.statut}</span></Link>)}
      </section>
      <section className="glass tile tall">
        <div className="h6">Répartition par statut</div>
        {STATUTS.map((s) => <div key={s} className="bar-row"><span>{s}</span><div className="bar"><i style={{ width: (k.parStatut[s] / max) * 100 + '%' }} /></div><b>{k.parStatut[s]}</b></div>)}
      </section>
      <section className="glass tile quick">
        {[['/interventions', '🛠'], ['/clients', '👥'], ['/pieces', '⚙'], ['/interventions?statut=reparation', '🔧']].map(([to, ic]) => <Link key={to} to={to}>{ic}</Link>)}
      </section>
    </div></Async>)
}
