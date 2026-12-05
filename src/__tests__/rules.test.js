import { describe, expect, it } from 'vitest'
import { canAdvance, canDeleteClient, canUsePiece, costOf } from '../rules'
describe('règles métier', () => {
  it('refuse de supprimer un client avec appareils', () => expect(canDeleteClient(1, [{ clientId: 1 }])).toMatch(/refusée/))
  it('autorise la suppression sans appareil', () => expect(canDeleteClient(2, [{ clientId: 1 }])).toBeNull())
  it('refuse la réparation sans devis accepté', () => expect(canAdvance({ devisAccepte: false }, 'reparation')).toMatch(/devis/))
  it('refuse la livraison sans paiement', () => expect(canAdvance({ paye: false }, 'livree')).toMatch(/payée/))
  it('refuse une pièce hors stock', () => expect(canUsePiece({ nom: 'SSD', stock: 0 }, 1)).toMatch(/Stock insuffisant/))
  it('calcule le coût', () => expect(costOf({ montantMO: 100, pieces: [{ pieceId: 1, qty: 2 }] }, [{ id: 1, prix: 50 }])).toBe(200))
})
