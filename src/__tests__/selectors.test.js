import { describe, expect, it } from 'vitest'
import { selectFiltered, selectStats } from '../store/selectors'
const state = { interventions: { items: [
  { id: 1, appareilId: 1, clientId: 1, description: 'Écran', statut: 'diagnostic', devisAccepte: true, paye: true, montantMO: 100, pieces: [] },
  { id: 2, appareilId: 2, clientId: 2, description: 'Batterie', statut: 'livree', devisAccepte: true, paye: false, montantMO: 50, pieces: [] }] },
  appareils: { items: [{ id: 1, libelle: 'PC' }, { id: 2, libelle: 'Tel' }] }, pieces: { items: [{ id: 1, stock: 1, prix: 10 }] } }
describe('sélecteurs', () => {
  it('filtre par recherche et statut combinés', () => expect(selectFiltered(state, 'écran', 'diagnostic', '')).toHaveLength(1))
  it('filtre par client', () => expect(selectFiltered(state, '', '', '2')[0].id).toBe(2))
  it('calcule les indicateurs', () => expect(selectStats(state)).toMatchObject({ enCours: 1, chiffreAffaires: 100, aEncaisser: 50, stockBas: 1, taux: 50 }))
})
