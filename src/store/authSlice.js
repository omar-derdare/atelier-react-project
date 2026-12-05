import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api } from '../api'

const saved = () => { try { return JSON.parse(sessionStorage.getItem('user')) } catch { return null } }

export const login = createAsyncThunk('auth/login', async ({ email, password }) => {
  const r = await api(`/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`)
  if (!r.length) throw new Error('Identifiants incorrects')
  const { password: _p, ...user } = r[0]
  sessionStorage.setItem('user', JSON.stringify(user))
  return user
})

const slice = createSlice({
  name: 'auth', initialState: { user: saved(), status: 'idle', error: null },
  reducers: { logout(s) { s.user = null; sessionStorage.removeItem('user') } },
  extraReducers: (b) => b
    .addCase(login.pending, (s) => { s.status = 'loading'; s.error = null })
    .addCase(login.fulfilled, (s, a) => { s.status = 'ok'; s.user = a.payload })
    .addCase(login.rejected, (s, a) => { s.status = 'error'; s.error = a.error.message }),
})
export const { logout } = slice.actions
export default slice.reducer
