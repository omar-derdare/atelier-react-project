import { useEffect, useState } from 'react'
import useDebounce from '../hooks/useDebounce'

// Champ de recherche : n'écrit dans l'URL qu'après 300 ms sans frappe.
export default function SearchBox({ value, onChange, placeholder = 'Recherche…' }) {
  const [text, setText] = useState(value)
  const debounced = useDebounce(text, 300)
  useEffect(() => { if (debounced !== value) onChange(debounced) }, [debounced]) // eslint-disable-line
  return <input className="form-control" aria-label="Recherche" placeholder={placeholder} value={text} onChange={(e) => setText(e.target.value)} />
}
