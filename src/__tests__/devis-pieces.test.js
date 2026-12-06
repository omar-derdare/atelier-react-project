import { describe, expect, it, vi } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import { canAcceptDevis, canDeletePiece, validateDevis, validatePiece } from '../rules'

vi.stubGlobal('sessionStorage', { getItem: () => null, setItem: () => {}, removeItem: () => {} })
const { default: auth, login } = await import('../store/authSlice')
const future = new Date(Date.now() + 864e5).toISOString()

describe('règles devis / pièces', () => {
  it('refuse un devis si le stock est insuffisant', () =>
    expect(canAcceptDevis({ status: 'En attente', validUntil: future, items: [{ pieceId: 1, qty: 3 }] }, [{ id: 1, nom: 'SSD', stock: 1 }])).toMatch(/stock insuffisant/))
  it('accepte un devis avec stock suffisant', () =>
    expect(canAcceptDevis({ status: 'En attente', validUntil: future, items: [{ pieceId: 1, qty: 1 }] }, [{ id: 1, nom: 'SSD', stock: 1 }])).toBeNull())
  it('refuse un devis expiré', () =>
    expect(canAcceptDevis({ status: 'En attente', validUntil: '2020-01-01', items: [] }, [])).toMatch(/plus en attente/))
  it('refuse un devis à prix négatif', () => expect(validateDevis({ laborCost: -5, items: [] })).toMatch(/négatifs/))
  it('refuse un stock négatif', () => expect(validatePiece({ stock: -1, prix: 10 })).toMatch(/négatifs/))
  it('refuse de supprimer une pièce utilisée par une intervention active', () =>
    expect(canDeletePiece('7', [{ statut: 'reparation', pieces: [{ pieceId: 7 }] }])).toMatch(/active/))
})

describe('authentification', () => {
  const mk = (users) => { vi.stubGlobal('fetch', async () => ({ ok: true, status: 200, json: async () => users })); return configureStore({ reducer: { auth } }) }
  const users = [{ type: 'user', email: 'a@a.ma', password: 'ok', role: 'admin', nom: 'A' }]
  it('connecte avec des identifiants valides (sans exposer le mot de passe)', async () => {
    const s = mk(users); await s.dispatch(login({ email: 'a@a.ma', password: 'ok' }))
    expect(s.getState().auth.user).toMatchObject({ role: 'admin' }); expect(s.getState().auth.user.password).toBeUndefined()
  })
  it('refuse des identifiants invalides', async () => {
    const s = mk(users); await s.dispatch(login({ email: 'a@a.ma', password: 'non' }))
    expect(s.getState().auth.user).toBeNull(); expect(s.getState().auth.error).toBe('Identifiants incorrects')
  })
})
