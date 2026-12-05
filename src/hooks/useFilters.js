import { useSearchParams } from 'react-router-dom'

// Hook perso 2 : recherche et filtres stockés dans l'URL (?q=&statut=&client=).
export default function useFilters() {
  const [params, setParams] = useSearchParams()
  const set = (k, v) => { const p = new URLSearchParams(params); v ? p.set(k, v) : p.delete(k); setParams(p) }
  return { q: params.get('q') || '', statut: params.get('statut') || '', client: params.get('client') || '', set }
}
