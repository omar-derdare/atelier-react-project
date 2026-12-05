import { configureStore } from '@reduxjs/toolkit'
import auth from './authSlice'
import { makeCrud } from './crudSlice'

export const clients = makeCrud('clients')
export const appareils = makeCrud('appareils')
export const pieces = makeCrud('pieces')
export const interventions = makeCrud('interventions')

export const store = configureStore({
  reducer: { auth, clients: clients.reducer, appareils: appareils.reducer, pieces: pieces.reducer, interventions: interventions.reducer },
})
