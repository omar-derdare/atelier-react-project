import { useSelector } from 'react-redux'
import { selectUser } from '../store/selectors'

// Hook perso : utilisateur courant + permissions par rôle (admin / technicien).
// Attention : ce contrôle est côté interface seulement, il ne remplace pas la sécurité d'un vrai backend.
export default function useAuth() {
  const user = useSelector(selectUser)
  return { user, isAdmin: user?.role === 'admin', isTechnician: user?.role === 'technicien' }
}
