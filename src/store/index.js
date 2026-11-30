import { configureStore } from '@reduxjs/toolkit'
import hotels from './state/hotels.slice'
import auth from './state/auth.slice'

export default configureStore({
  reducer: { hotels, auth },
})
