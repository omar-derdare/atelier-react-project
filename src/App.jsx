import { Route, Routes, Link } from 'react-router-dom'
import Layout from './components/Layout'
import Protected from './components/Protected'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Interventions from './pages/Interventions'
import InterventionDetail from './pages/InterventionDetail'
import Clients from './pages/Clients'
import Devis from './pages/Devis'
import Pieces from './pages/Pieces'

const NotFound = () => <div className="container text-center mt-5"><h1>404</h1><Link to="/">Retour à l’accueil</Link></div>

export default function App() {
  return (<Routes>
    <Route path="/login" element={<Login />} />
    <Route element={<Protected><Layout /></Protected>}>
      <Route index element={<Dashboard />} />
      <Route path="interventions" element={<Interventions />} />
      <Route path="interventions/:id" element={<InterventionDetail />} />
      <Route path="clients" element={<Clients />} />
      <Route path="devis" element={<Protected roles={['admin']}><Devis /></Protected>} />
      <Route path="pieces" element={<Pieces />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>)
}
