import { configureStore } from '@reduxjs/toolkit'
import auth from './authSlice'
import { makeCrud } from './crudSlice'

export const clients = makeCrud('clients', 'client')
export const appareils = makeCrud('appareils', 'appareil')
export const pieces = makeCrud('pieces', 'piece')
export const devis = makeCrud('devis', 'devis')
export const interventions = makeCrud('interventions', 'intervention')

export const store = configureStore({
  reducer: { auth, clients: clients.reducer, appareils: appareils.reducer, pieces: pieces.reducer, interventions: interventions.reducer, devis: devis.reducer },
})
