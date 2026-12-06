import { createSelector } from '@reduxjs/toolkit'
import { STATUTS, costOf, devisStatus } from '../rules'

// Sélecteurs de base (hors composants)
export const selectUser = (s) => s.auth.user
export const selectInterventions = (s) => s.interventions.items
export const selectPieces = (s) => s.pieces.items
export const selectDevis = (s) => s.devis.items
export const selectClients = (s) => s.clients.items
export const selectAppareils = (s) => s.appareils.items
export const selectInterventionById = (s, id) => s.interventions.items.find((i) => String(i.id) === String(id))

// Dérivé mémorisé : recherche + 2 filtres. Aucune liste filtrée n'est stockée.
export const selectFiltered = createSelector(
  [selectInterventions, selectAppareils, (_s, q) => q, (_s, _q, statut) => statut, (_s, _q, _st, clientId) => clientId],
  (items, apps, q, statut, clientId) => {
    const t = (q || '').toLowerCase()
    return items.filter((i) => {
      const label = apps.find((a) => String(a.id) === String(i.appareilId))?.libelle ?? ''
      return (!t || (i.description + ' ' + label).toLowerCase().includes(t)) &&
        (!statut || i.statut === statut) && (!clientId || String(i.clientId) === clientId)
    })
  })

// Dérivé mémorisé : recherche de pièces (aucune liste filtrée dans le store).
export const selectPiecesSearch = createSelector([selectPieces, (_s, q) => q], (pp, q) =>
  pp.filter((p) => p.nom.toLowerCase().includes((q || '').toLowerCase())))

// Dérivé mémorisé : 4 indicateurs calculés du tableau de bord.
export const selectStats = createSelector([selectInterventions, selectPieces], (ii, pp) => ({
  enCours: ii.filter((i) => i.statut !== 'livree').length,
  chiffreAffaires: ii.filter((i) => i.paye).reduce((t, i) => t + costOf(i, pp), 0),
  aEncaisser: ii.filter((i) => !i.paye && i.devisAccepte).reduce((t, i) => t + costOf(i, pp), 0),
  stockBas: pp.filter((p) => p.stock <= 2).length,
  taux: ii.length ? Math.round((ii.filter((i) => ['terminee', 'livree'].includes(i.statut)).length / ii.length) * 100) : 0,
  parStatut: Object.fromEntries(STATUTS.map((st) => [st, ii.filter((i) => i.statut === st).length])),
  recentes: ii.slice(-4).reverse(),
}))

// Dérivé mémorisé : vue d'ensemble du tableau de bord (clients, appareils, devis en attente + indicateurs).
export const selectOverview = createSelector([selectStats, selectClients, selectAppareils, selectDevis], (st, cl, ap, dv) => ({
  ...st, clients: cl.length, appareils: ap.length, devisAttente: dv.filter((d) => devisStatus(d) === 'En attente').length,
}))
