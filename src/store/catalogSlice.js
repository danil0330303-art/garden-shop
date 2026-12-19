import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchCatalog } from '../api/shop'

export const loadCatalog = createAsyncThunk('catalog/load', fetchCatalog)

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: { products: [], categories: [], status: 'idle' },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadCatalog.pending, state => { state.status = 'loading' })
      .addCase(loadCatalog.fulfilled, (state, action) => {
        Object.assign(state, action.payload, { status: 'ready' })
      })
      .addCase(loadCatalog.rejected, state => { state.status = 'error' })
  }
})

export default catalogSlice.reducer
