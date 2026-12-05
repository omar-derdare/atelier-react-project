import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/authSlice'
import { selectUser } from '../store/selectors'
import logo from '../assets/logo.svg'

export default function Layout() {
  const user = useSelector(selectUser), dispatch = useDispatch(), nav = useNavigate()
  return (<>
    <nav className="navbar navbar-expand navbar-dark bg-primary px-3">
      <span className="navbar-brand"><img src={logo} width="28" alt="" className="me-2" />Atelier</span>
      <div className="navbar-nav me-auto">
        <NavLink className="nav-link" to="/" end>Tableau de bord</NavLink>
        <NavLink className="nav-link" to="/interventions">Interventions</NavLink>
        <NavLink className="nav-link" to="/clients">Clients</NavLink>
        <NavLink className="nav-link" to="/pieces">Pièces</NavLink>
      </div>
      <span className="text-white me-3 small">{user.nom} ({user.role})</span>
      <button className="btn btn-sm btn-light" onClick={() => { dispatch(logout()); nav('/login') }}>Déconnexion</button>
    </nav>
    <main className="container py-4 fade-in"><Outlet /></main>
  </>)
}
