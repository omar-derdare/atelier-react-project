import { useEffect, useState } from 'react'

// Hook perso : renvoie `value` seulement après `ms` millisecondes sans changement (évite une requête/filtre à chaque frappe).
export default function useDebounce(value, ms = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => { const t = setTimeout(() => setDebounced(value), ms); return () => clearTimeout(t) }, [value, ms])
  return debounced
}
