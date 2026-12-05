import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectUser } from '../store/selectors'

export default function Protected({ children }) {
  return useSelector(selectUser) ? children : <Navigate to="/login" replace />
}
