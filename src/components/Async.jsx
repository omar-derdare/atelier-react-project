// Les 4 états d'un écran : chargement, erreur, vide, rempli.
export default function Async({ status, error, empty, children }) {
  if (status === 'idle' || status === 'loading') return <div className="text-center p-4"><div className="spinner-border" role="status" /></div>
  if (status === 'error') return <div className="alert alert-danger">Impossible de charger les données : {error}. Le serveur est-il lancé ?</div>
  if (empty) return <div className="alert alert-secondary">Aucune donnée à afficher.</div>
  return children
}
