import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/authSlice'
import { selectUser } from '../store/selectors'
import logo from '../assets/logo.svg'

const NAV = [['/', '▦', 'Tableau de bord'], ['/interventions', '🛠', 'Interventions'], ['/clients', '👥', 'Clients'], ['/pieces', '⚙', 'Pièces']]

export default function Layout() {
  const user = useSelector(selectUser), dispatch = useDispatch(), nav = useNavigate(), { pathname } = useLocation()
  const [now, setNow] = useState(new Date()), [dark, setDark] = useState(true)
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t) }, [])
  useEffect(() => { document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light') }, [dark])
  const time = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  const date = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <div className="shell">
      <aside className="rail glass">
        <img src={logo} width="38" alt="Atelier" />
        <div className="rail-nav">{NAV.map(([to, ic, t]) => <NavLink key={to} to={to} end={to === '/'} title={t} className="rail-link">{ic}</NavLink>)}</div>
        <button className="rail-link border-0" title="Déconnexion" onClick={() => { dispatch(logout()); nav('/login') }}>⏻</button>
      </aside>
      <div className="flex-grow-1 p-3 p-lg-4 min-w-0">
        <header className="topbar">
          <div><div className="clock">{time}</div><div className="small opacity-75 text-capitalize">{date}</div></div>
          <input className="pill-search glass" placeholder="🔎  Rechercher une réparation…" onKeyDown={(e) => e.key === 'Enter' && nav('/interventions?q=' + encodeURIComponent(e.target.value))} />
          <button className="pill-btn glass" onClick={() => setDark(!dark)} title="Thème">{dark ? '🌙' : '☀️'}</button>
          <span className="pill-btn glass">🔔</span>
          <span className="avatar" title={user.nom + ' (' + user.role + ')'}>{user.nom[0]}</span>
        </header>
        <main className={'fade-in ' + (pathname === '/' ? '' : 'glass p-4')}><Outlet /></main>
      </div>
    </div>)
}
