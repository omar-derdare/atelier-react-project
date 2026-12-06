import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectUser } from '../store/selectors'

// Route protégée : non connecté -> /login ; rôle non autorisé -> accueil.
export default function Protected({ children, roles }) {
  const user = useSelector(selectUser)
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}
