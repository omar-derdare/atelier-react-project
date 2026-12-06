import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { listByType } from '../api'

const saved = () => { try { return JSON.parse(sessionStorage.getItem('user')) } catch { return null } }

export const login = createAsyncThunk('auth/login', async ({ email, password }) => {
  const found = (await listByType('user')).find((u) => u.email === email && u.password === password)
  if (!found) throw new Error('Identifiants incorrects')
  const { password: _p, ...user } = found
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
