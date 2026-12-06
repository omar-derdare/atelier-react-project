import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import Credit from '../components/Credit'
import { login } from '../store/authSlice'

export default function Login() {
  const d = useDispatch(), { user, status, error } = useSelector((s) => s.auth)
  const DEMO = { admin: { email: 'admin@atelier.ma', password: 'admin123' }, technicien: { email: 'tech@atelier.ma', password: 'tech123' } }
  const [f, setF] = useState(DEMO.admin)
  if (user) return <Navigate to="/" replace />
  return (<>
    <div className="glass p-4 fade-in mx-auto" style={{ maxWidth: 380, marginTop: 100 }}>
      <h1 className="h3 mb-3">Connexion</h1>
      <div className="btn-group w-100 mb-3" role="group" aria-label="Compte de démonstration">
        {Object.keys(DEMO).map((r) => <button key={r} type="button" className={'btn ' + (f.email === DEMO[r].email ? 'btn-primary' : 'btn-outline-light')} onClick={() => setF(DEMO[r])}>{r === 'admin' ? 'Admin' : 'Technicien'}</button>)}
      </div>
      <input className="form-control mb-2" placeholder="E-mail" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <input className="form-control mb-2" type="password" placeholder="Mot de passe" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      {status === 'error' && <div className="alert alert-danger py-2">{error}</div>}
      <button className="btn btn-primary w-100" disabled={status === 'loading'} onClick={() => d(login(f))}>Se connecter</button>
    </div>
      <Credit /></>)
}
