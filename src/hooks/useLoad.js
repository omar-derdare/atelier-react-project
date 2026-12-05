import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

// Hook perso 1 : charge des slices au montage de l'écran.
export default function useLoad(...slices) {
  const dispatch = useDispatch()
  useEffect(() => { slices.forEach((s) => dispatch(s.fetchAll())) }, []) // eslint-disable-line
}
