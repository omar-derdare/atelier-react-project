import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api, listByType } from '../api'

// Fabrique une slice CRUD + ses 4 thunks (pending / fulfilled / rejected gérés).
export function makeCrud(name, type) {
  const fetchAll = createAsyncThunk(name + '/fetchAll', () => listByType(type))
  const create = createAsyncThunk(name + '/create', (d) => api('', { method: 'POST', body: { ...d, type } }))
  const update = createAsyncThunk(name + '/update', (d) => api('/' + d.id, { method: 'PUT', body: { ...d, type } }))
  const remove = createAsyncThunk(name + '/remove', async (id) => { await api('/' + id, { method: 'DELETE' }); return id })
  const slice = createSlice({
    name, initialState: { items: [], status: 'idle', error: null }, reducers: {},
    extraReducers: (b) => b
      .addCase(fetchAll.pending, (s) => { s.status = 'loading'; s.error = null })
      .addCase(fetchAll.fulfilled, (s, a) => { s.status = 'ok'; s.items = a.payload })
      .addCase(fetchAll.rejected, (s, a) => { s.status = 'error'; s.error = a.error.message })
      .addCase(create.fulfilled, (s, a) => { s.items.push(a.payload) })
      .addCase(update.fulfilled, (s, a) => { s.items = s.items.map((i) => (i.id === a.payload.id ? a.payload : i)) })
      .addCase(remove.fulfilled, (s, a) => { s.items = s.items.filter((i) => i.id !== a.payload) }),
  })
  return { reducer: slice.reducer, fetchAll, create, update, remove }
}
