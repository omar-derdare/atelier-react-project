import { describe, expect, it } from 'vitest'
import { selectOverview } from '../store/selectors'
describe('vue d’ensemble du tableau de bord', () => {
  it('calcule clients, appareils et devis en attente', () => {
    const state = { interventions: { items: [] }, pieces: { items: [] }, appareils: { items: [{ id: 1 }] }, clients: { items: [{ id: 1 }, { id: 2 }] },
      devis: { items: [{ status: 'En attente', validUntil: new Date(Date.now() + 864e5).toISOString() }, { status: 'Accepté', validUntil: '2020-01-01' }] } }
    expect(selectOverview(state)).toMatchObject({ clients: 2, appareils: 1, devisAttente: 1, taux: 0 })
  })
})
