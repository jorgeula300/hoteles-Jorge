import { createSlice } from '@reduxjs/toolkit'

const SESSION_KEY = 'estadia.session'

const loadSession = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY))
  } catch {
    return null
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: loadSession() },
  reducers: {
    signedIn: (state, action) => {
      state.user = action.payload
      localStorage.setItem(SESSION_KEY, JSON.stringify(action.payload))
    },
    signedOut: (state) => {
      state.user = null
      localStorage.removeItem(SESSION_KEY)
    },
  },
})

export const { signedIn, signedOut } = authSlice.actions
export default authSlice.reducer
