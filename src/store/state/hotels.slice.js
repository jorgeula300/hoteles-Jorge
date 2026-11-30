import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { demoApi } from '../../services/demoApi'

export const fetchHotels = createAsyncThunk('hotels/fetch', () => demoApi.getHotels())

const hotelsSlice = createSlice({
  name: 'hotels',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHotels.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchHotels.fulfilled, (state, action) => {
        state.status = 'ready'
        state.list = action.payload
      })
      .addCase(fetchHotels.rejected, (state, action) => {
        state.status = 'error'
        state.error = action.error.message
      })
  },
})

export default hotelsSlice.reducer
