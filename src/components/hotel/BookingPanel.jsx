import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router-dom'
import { demoApi, nightsBetween } from '../../services/demoApi'
import { addDays, longDate, plural, todayISO, usd } from '../../utils/format'
import Postmark from '../shared/Postmark'
import Icon from '../shared/Icon'

const BookingPanel = ({ hotel }) => {
  const user = useSelector((state) => state.auth.user)
  const location = useLocation()
  const [confirmed, setConfirmed] = useState(null)
  const [error, setError] = useState('')
  const today = todayISO()

  const { register, handleSubmit, watch, formState: { isSubmitting, errors } } = useForm({
    defaultValues: { checkIn: addDays(today, 14), checkOut: addDays(today, 17) },
  })
  const checkIn = watch('checkIn')
  const checkOut = watch('checkOut')
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0

  const submit = async (data) => {
    setError('')
    try {
      const booking = await demoApi.createBooking(user.id, { hotelId: hotel.id, ...data })
      setConfirmed(booking)
    } catch (err) {
      setError(err.message)
    }
  }

  if (confirmed) {
    const n = nightsBetween(confirmed.checkIn, confirmed.checkOut)
    return (
      <div className="airmail-border animate-[arrive_500ms_cubic-bezier(0.16,1,0.3,1)] bg-white">
        <div className="relative p-6">
          <Postmark
            checkIn={confirmed.checkIn}
            checkOut={confirmed.checkOut}
            city={hotel.city.name}
            size={120}
            className="absolute -right-2 -top-3 rotate-[-10deg] animate-[stamp_450ms_cubic-bezier(0.16,1,0.3,1)_200ms_both]"
          />
          <h2 className="max-w-[60%] text-2xl font-bold leading-tight">{hotel.name}</h2>
          <p className="mt-1.5 flex items-center gap-1.5 font-semibold text-seal"><Icon name="check" size={17} /> Reserva confirmada</p>
          <dl className="mt-6 space-y-2 text-[15px]">
            <div className="flex justify-between gap-4"><dt className="text-ink-soft">Entrada</dt><dd className="font-semibold">{longDate(confirmed.checkIn)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink-soft">Salida</dt><dd className="font-semibold">{longDate(confirmed.checkOut)}</dd></div>
            <div className="flex justify-between gap-4 border-t border-line pt-2"><dt className="text-ink-soft">{plural(n, 'noche', 'noches')}</dt><dd className="text-lg font-bold tabular-nums">{usd(n * hotel.price)}</dd></div>
          </dl>
          <Link to="/reservations" className="btn-ink mt-6 w-full">Ver en Mis reservas <Icon name="arrow" size={18} /></Link>
          <button onClick={() => setConfirmed(null)} className="mt-3 w-full text-center text-[15px] font-semibold text-ink-soft underline decoration-line hover:text-ink">
            Reservar otras fechas
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg bg-white p-6 shadow-lift">
      <p className="tabular-nums">
        <span className="text-[34px] font-bold leading-none">{usd(hotel.price)}</span>
        <span className="ml-1.5 text-ink-soft">/ noche</span>
      </p>

      <form onSubmit={handleSubmit(submit)} className="mt-5" noValidate>
        <fieldset disabled={!user} className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="label mb-1 block text-ink-soft">Entrada</span>
            <input type="date" min={today} className="field !px-2.5 tabular-nums" {...register('checkIn', { required: true })} />
          </label>
          <label className="block">
            <span className="label mb-1 block text-ink-soft">Salida</span>
            <input
              type="date"
              min={checkIn ? addDays(checkIn, 1) : today}
              aria-invalid={nights < 1 ? 'true' : 'false'}
              className="field !px-2.5 tabular-nums"
              {...register('checkOut', { required: true, validate: (v) => nightsBetween(checkIn, v) >= 1 })}
            />
          </label>
        </fieldset>

        {nights >= 1 ? (
          <dl className="mt-5 space-y-2 text-[15px]">
            <div className="flex justify-between"><dt className="text-ink-soft">{usd(hotel.price)} × {plural(nights, 'noche', 'noches')}</dt><dd className="tabular-nums">{usd(nights * hotel.price)}</dd></div>
            <div className="flex justify-between border-t border-line pt-2 text-lg font-bold"><dt>Total</dt><dd className="tabular-nums">{usd(nights * hotel.price)}</dd></div>
          </dl>
        ) : (
          <p className="mt-4 text-sm text-post" role="alert">La salida debe ser al menos un día después de la entrada.</p>
        )}

        {(error || errors.checkIn) && <p className="mt-3 text-sm text-post" role="alert">{error || 'Elige la fecha de entrada.'}</p>}

        {user ? (
          <button className="btn-primary mt-5 w-full !py-3 text-[17px]" disabled={isSubmitting || nights < 1}>
            {isSubmitting ? 'Confirmando…' : 'Reservar'}
          </button>
        ) : (
          <Link to="/login" state={{ from: location.pathname }} className="btn-primary mt-5 w-full !py-3 text-[17px]">
            Inicia sesión para reservar
          </Link>
        )}
        <p className="mt-3 text-center text-sm text-ink-soft">No se hace ningún cobro: es una demo.</p>
      </form>
    </div>
  )
}

export default BookingPanel
