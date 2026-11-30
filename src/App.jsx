import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { fetchHotels } from './store/state/hotels.slice'
import SiteHeader from './components/shared/SiteHeader'
import SiteFooter from './components/shared/SiteFooter'
import HomePage from './pages/HomePage'
import HotelPage from './pages/HotelPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ReservationsPage from './pages/ReservationsPage'

const ProtectedRoute = () => {
  const user = useSelector((state) => state.auth.user)
  const location = useLocation()
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location.pathname }} />
}

const NotFound = () => (
  <div className="mx-auto max-w-xl px-5 py-24 text-center">
    <h1 className="text-3xl font-bold">Esta página no existe.</h1>
    <p className="mt-2 text-ink-soft">Revisa el enlace o vuelve al catálogo.</p>
    <Link to="/" className="btn-ink mt-6">Ver hoteles</Link>
  </div>
)

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchHotels())
  }, [dispatch])

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hotels/:id" element={<HotelPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/registrer" element={<Navigate to="/register" replace />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/reservations" element={<ReservationsPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
