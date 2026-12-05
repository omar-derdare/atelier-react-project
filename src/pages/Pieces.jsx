import { useSelector } from 'react-redux'
import useLoad from '../hooks/useLoad'
import Async from '../components/Async'
import { pieces } from '../store'
import { selectPieces } from '../store/selectors'

export default function Pieces() {
  useLoad(pieces)
  const { status, error } = useSelector((s) => s.pieces), list = useSelector(selectPieces)
  return (<><h1 className="h3 mb-3">Pièces détachées</h1>
    <Async status={status} error={error} empty={!list.length}>
      <table className="table"><thead><tr><th>Pièce</th><th>Stock</th><th>Prix</th></tr></thead>
        <tbody>{list.map((p) => <tr key={p.id}><td>{p.nom}</td><td className={p.stock <= 2 ? 'text-danger fw-bold' : ''}>{p.stock}</td><td>{p.prix} MAD</td></tr>)}</tbody></table></Async></>)
}
