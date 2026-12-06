import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'
import useAuth from '../hooks/useAuth'
import Credit from './Credit'
import logo from '../assets/logo.svg'

const NAV = [['/', '▦', 'Tableau de bord'], ['/interventions', '🛠', 'Interventions'], ['/clients', '👥', 'Clients'], ['/pieces', '⚙', 'Pièces'], ['/devis', '🧾', 'Devis', 'admin']]

export default function Layout() {
  const { user } = useAuth(), dispatch = useDispatch(), nav = useNavigate(), { pathname } = useLocation()
  const [now, setNow] = useState(new Date()), [dark, setDark] = useState(true), [open, setOpen] = useState(false)
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t) }, [])
  useEffect(() => { document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light') }, [dark])
  // Menu mobile : pas de scroll d'arrière-plan tant qu'il est ouvert, fermeture avec Échap.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])
  const time = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  const date = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
  return (
    <div className="window">
      <div className="titlebar" aria-hidden="true"><i style={{ background: '#ff5f57' }} /><i style={{ background: '#febc2e' }} /><i style={{ background: '#28c840' }} /><span className="ms-2">Atelier Pro — Gestion de réparation</span></div>
    <div className="shell">
      {open && <div className="overlay" onClick={() => setOpen(false)} aria-hidden="true" />}
      <aside id="menu" className={'drawer glass' + (open ? ' open' : '')} aria-label="Navigation principale">
        <div className="brand"><img src={logo} width="38" alt="" />Atelier Pro</div>
        <nav className="d-flex flex-column gap-1 flex-grow-1">
          {NAV.filter(([, , , role]) => !role || role === user.role).map(([to, ic, t]) =>
            <NavLink key={to} to={to} end={to === '/'} className="drawer-link" onClick={() => setOpen(false)}><span aria-hidden="true">{ic}</span>{t}</NavLink>)}
        </nav>
        <div className="version glass-in small"><b>{user.nom}</b><br /><span className="opacity-75">{user.role} · v1.0</span></div>
        <button className="btn btn-outline-light btn-sm" onClick={() => { dispatch(logout()); nav('/login') }}>Déconnexion</button>
      </aside>
      <div className="flex-grow-1 p-3 p-lg-4 min-w-0">
        <header className="topbar">
          <button className="burger pill-btn glass" aria-label="Ouvrir le menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>☰</button>
          <div><div className="clock">{time}</div><div className="small opacity-75 text-capitalize">{date}</div></div>
          <input className="pill-search glass" aria-label="Recherche rapide" placeholder="🔎  Rechercher une réparation…" onKeyDown={(e) => e.key === 'Enter' && nav('/interventions?q=' + encodeURIComponent(e.target.value))} />
          <button className="pill-btn glass ms-auto ms-lg-0" onClick={() => setDark(!dark)} aria-label="Changer le thème">{dark ? '🌙' : '☀️'}</button>
          <span className="avatar" title={user.nom}>{user.nom[0]}</span>
        </header>
        <main className={'fade-in ' + (pathname === '/' ? '' : 'glass p-3 p-md-4')}><Outlet /></main>
        <Credit />
      </div>
    </div>
    </div>)
}
