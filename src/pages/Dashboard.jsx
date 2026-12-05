import { useSelector } from 'react-redux'
import useLoad from '../hooks/useLoad'
import Async from '../components/Async'
import { interventions, pieces } from '../store'
import { selectStats } from '../store/selectors'

export default function Dashboard() {
  useLoad(interventions, pieces)
  const st = useSelector((s) => s.interventions.status), er = useSelector((s) => s.interventions.error)
  const k = useSelector(selectStats)
  const cards = [['Réparations en cours', k.enCours], ['Chiffre d’affaires encaissé', k.chiffreAffaires + ' MAD'], ['Reste à encaisser', k.aEncaisser + ' MAD'], ['Pièces en stock bas (≤2)', k.stockBas]]
  return (<><h1 className="h3 mb-3">Tableau de bord</h1>
    <Async status={st} error={er}><div className="row g-3">{cards.map(([t, v]) =>
      <div className="col-md-3" key={t}><div className="card card-hover"><div className="card-body"><div className="text-muted small">{t}</div><div className="fs-3 fw-bold">{v}</div></div></div></div>)}</div></Async></>)
}
