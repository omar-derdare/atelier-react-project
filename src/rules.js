// Règles métier : chaque fonction renvoie un message de refus, ou null si l'opération est permise.
export const canDeleteClient = (clientId, appareils) =>
  appareils.some((a) => a.clientId === clientId) ? 'Suppression refusée : ce client possède encore des appareils.' : null

export const canAdvance = (i, next) => {
  if (next === 'reparation' && !i.devisAccepte) return 'Le devis doit être accepté avant de démarrer la réparation.'
  if (next === 'livree' && !i.paye) return 'Livraison refusée : l’intervention n’est pas payée.'
  return null
}

export const canUsePiece = (piece, qty) =>
  qty > piece.stock ? `Stock insuffisant pour « ${piece.nom} » (disponible : ${piece.stock}).` : null

export const costOf = (i, pieces) =>
  i.montantMO + i.pieces.reduce((t, l) => t + l.qty * (pieces.find((p) => p.id === l.pieceId)?.prix ?? 0), 0)

export const STATUTS = ['diagnostic', 'devis', 'reparation', 'terminee', 'livree']
