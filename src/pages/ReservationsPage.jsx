import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { demoApi } from '../services/demoApi'
import { fetchHotels } from '../store/state/hotels.slice'
import BookingCard from '../components/reservations/BookingCard'
import { plural } from '../utils/format'

const ReservationsPage = () => {
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const [bookings, setBookings] = useState(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    demoApi.getBookings(user.id).then(setBookings)
  }, [user.id])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 3500)
    return () => clearTimeout(t)
  }, [toast])

  const cancel = async (booking) => {
    await demoApi.deleteBooking(user.id, booking.id)
    setBookings((list) => list.filter((b) => b.id !== booking.id))
    setToast(`Reserva en ${booking.hotel.name} eliminada.`)
  }

  const review = async (booking, data) => {
    await demoApi.createReview(user, { bookingId: booking.id, hotelId: booking.hotel.id, ...data })
    setBookings((list) => list.map((b) => (b.id === booking.id ? { ...b, reviewed: true } : b)))
    dispatch(fetchHotels()) // la nueva reseña cambia la calificación del catálogo
    setToast('Gracias. Tu reseña ya aparece en la página del hotel.')
  }

  return (
    <div className="mx-auto max-w-[1100px] px-5 pt-10 md:px-8 lg:pt-12">
      <h1 className="text-[34px] font-bold leading-[1.05] tracking-[-0.025em] md:text-[44px]">Mis reservas</h1>
      <p className="mt-2 text-[17px] text-ink-soft">
        {bookings ? (bookings.length ? `${plural(bookings.length, 'reserva', 'reservas')} a nombre de ${user.firstName} ${user.lastName}.` : 'Aún no tienes reservas.') : 'Cargando…'}
      </p>

      {bookings === null ? (
        <div className="mt-8 h-56 animate-pulse rounded-lg bg-line/60" aria-busy="true" />
      ) : bookings.length === 0 ? (
        <div className="mt-8 rounded-lg border-[1.5px] border-dashed border-line bg-white px-6 py-14 text-center">
          <p className="text-xl font-bold">Tu próxima estadía empieza aquí.</p>
          <p className="mt-2 text-ink-soft">Elige un hotel, marca tus fechas y la confirmación llegará sellada a esta página.</p>
          <Link to="/" className="btn-primary mt-6">Explorar hoteles</Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-6">
          {bookings.map((b) => (
            <BookingCard key={b.id} booking={b} onCancel={cancel} onReview={review} />
          ))}
        </ul>
      )}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center px-5">
        {toast && (
          <p className="animate-[arrive_300ms_ease-out] rounded-md bg-ink px-4 py-3 text-[15px] text-white shadow-lift">{toast}</p>
        )}
      </div>
    </div>
  )
}

export default ReservationsPage
