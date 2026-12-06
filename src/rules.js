// Règles métier : chaque fonction renvoie un message de refus, ou null si l'opération est permise.
export const canDeleteClient = (clientId, appareils) =>
  appareils.some((a) => String(a.clientId) === String(clientId)) ? 'Suppression refusée : ce client possède encore des appareils.' : null

export const canAdvance = (i, next) => {
  if (next === 'reparation' && !i.devisAccepte) return 'Le devis doit être accepté avant de démarrer la réparation.'
  if (next === 'livree' && !i.paye) return 'Livraison refusée : l’intervention n’est pas payée.'
  return null
}

export const canUsePiece = (piece, qty) =>
  qty > piece.stock ? `Stock insuffisant pour « ${piece.nom} » (disponible : ${piece.stock}).` : null

export const costOf = (i, pieces) =>
  i.montantMO + i.pieces.reduce((t, l) => t + l.qty * (pieces.find((p) => String(p.id) === String(l.pieceId))?.prix ?? 0), 0)

export const STATUTS = ['diagnostic', 'devis', 'reparation', 'terminee', 'livree']

// ---- Devis et pièces ----
export const devisStatus = (d) => (d.status === 'En attente' && new Date(d.validUntil) < new Date() ? 'Expiré' : d.status)
export const devisTotal = (d, pieces) =>
  d.laborCost + d.items.reduce((t, l) => t + l.qty * (pieces.find((p) => String(p.id) === String(l.pieceId))?.prix ?? 0), 0)

export const validateDevis = (d) =>
  d.laborCost < 0 || d.items.some((l) => l.qty <= 0) ? 'Un devis ne peut pas contenir de prix ou de quantité négatifs.' : null

export const canAcceptDevis = (d, pieces) => {
  if (devisStatus(d) !== 'En attente') return 'Ce devis n’est plus en attente (refusé, accepté ou expiré).'
  for (const l of d.items) {
    const p = pieces.find((x) => String(x.id) === String(l.pieceId))
    if (!p || l.qty > p.stock) return `Acceptation refusée : stock insuffisant pour « ${p?.nom ?? 'pièce inconnue'} ».`
  }
  return null
}

export const validatePiece = (p) => (p.stock < 0 || p.prix < 0 ? 'Le stock et le prix ne peuvent pas être négatifs.' : null)

export const canDeletePiece = (id, interventions) =>
  interventions.some((i) => i.statut !== 'livree' && i.pieces.some((l) => String(l.pieceId) === String(id)))
    ? 'Suppression refusée : cette pièce est utilisée par une intervention active.' : null
