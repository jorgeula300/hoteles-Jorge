import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Postmark from '../shared/Postmark'
import Icon from '../shared/Icon'
import { longDate, plural, todayISO, usd } from '../../utils/format'

const StarPicker = ({ value, onChange }) => (
  <div role="radiogroup" aria-label="Calificación" className="flex gap-1">
    {[1, 2, 3, 4, 5].map((n) => (
      <button
        key={n}
        type="button"
        role="radio"
        aria-checked={value === n}
        aria-label={`${n} de 5`}
        onClick={() => onChange(n)}
        className="rounded p-0.5 text-stamp transition-transform hover:scale-110"
      >
        <Icon name="star" size={28} filled={n <= value} className={n <= value ? '' : 'text-line'} />
      </button>
    ))}
  </div>
)

const BookingCard = ({ booking, onCancel, onReview }) => {
  const [mode, setMode] = useState('idle') // idle | review | confirmCancel
  const [rating, setRating] = useState(5)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const { hotel } = booking
  const upcoming = booking.checkOut >= todayISO()

  const submitReview = async ({ comment }) => {
    await onReview(booking, { rating, comment })
    setMode('idle')
  }

  return (
    <li className="airmail-border bg-white">
      <article className="relative grid gap-5 p-4 sm:grid-cols-[200px_1fr] sm:p-5 md:grid-cols-[220px_1fr_150px]">
        <Link to={`/hotels/${hotel.id}`} className="stamp self-start">
          <span className="stamp-paper block"><img src={hotel.images[0].url.replace('w=1200', 'w=480')} alt={hotel.name} className="aspect-[4/3] w-full object-cover" /></span>
        </Link>

        <div className="min-w-0">
          <h2 className="text-2xl font-bold leading-tight tracking-[-0.01em]">
            <Link to={`/hotels/${hotel.id}`} className="hover:text-post">{hotel.name}</Link>
          </h2>
          <p className="label mt-1.5 flex items-center gap-2 text-ink-soft">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: hotel.city.ink }} />
            {hotel.city.name} · {upcoming ? 'Próxima estadía' : 'Estadía finalizada'}
          </p>
          <dl className="mt-4 grid max-w-md grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
            <div><dt className="text-ink-soft">Entrada</dt><dd className="font-semibold">{longDate(booking.checkIn)}</dd></div>
            <div><dt className="text-ink-soft">Salida</dt><dd className="font-semibold">{longDate(booking.checkOut)}</dd></div>
            <div><dt className="text-ink-soft">Duración</dt><dd className="font-semibold">{plural(booking.nights, 'noche', 'noches')}</dd></div>
            <div><dt className="text-ink-soft">Total</dt><dd className="text-lg font-bold tabular-nums">{usd(booking.total)}</dd></div>
          </dl>

          {mode === 'idle' && (
            <div className="mt-5 flex flex-wrap gap-2">
              {booking.reviewed ? (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-seal-tint px-3 py-2 text-[15px] font-semibold text-seal">
                  <Icon name="check" size={17} /> Reseña publicada
                </span>
              ) : (
                <button onClick={() => setMode('review')} className="btn-ink !py-2">
                  <Icon name="star" size={17} /> Calificar estadía
                </button>
              )}
              <button onClick={() => setMode('confirmCancel')} className="btn-ghost !py-2">
                <Icon name="trash" size={17} /> {upcoming ? 'Cancelar reserva' : 'Quitar del historial'}
              </button>
            </div>
          )}

          {mode === 'confirmCancel' && (
            <div className="mt-5 rounded-md bg-post-tint p-4" role="alertdialog" aria-label="Confirmar cancelación">
              <p className="font-semibold text-post">
                {upcoming ? '¿Cancelar esta reserva? No se puede deshacer.' : '¿Quitar esta estadía del historial?'}
              </p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => onCancel(booking)} className="btn-primary !py-2">Sí, {upcoming ? 'cancelar' : 'quitar'}</button>
                <button onClick={() => setMode('idle')} className="btn-ghost !py-2">No, volver</button>
              </div>
            </div>
          )}

          {mode === 'review' && (
            <form onSubmit={handleSubmit(submitReview)} className="mt-5 max-w-lg space-y-3 rounded-md border border-line bg-paper p-4" noValidate>
              <p className="font-semibold">¿Cómo estuvo tu estadía?</p>
              <StarPicker value={rating} onChange={setRating} />
              <label className="block">
                <span className="sr-only">Comentario</span>
                <textarea
                  rows={3}
                  placeholder="Cuéntale a otros viajeros qué te gustó y qué mejorarías."
                  aria-invalid={errors.comment ? 'true' : 'false'}
                  className="field resize-y"
                  {...register('comment', { required: true, validate: (v) => v.trim().length >= 10 })}
                />
              </label>
              {errors.comment && <p className="text-sm text-post" role="alert">Escribe al menos 10 caracteres.</p>}
              <div className="flex gap-2">
                <button className="btn-primary !py-2" disabled={isSubmitting}>{isSubmitting ? 'Publicando…' : 'Publicar reseña'}</button>
                <button type="button" onClick={() => setMode('idle')} className="btn-ghost !py-2">Cancelar</button>
              </div>
            </form>
          )}
        </div>

        <Postmark
          checkIn={booking.checkIn}
          checkOut={booking.checkOut}
          city={hotel.city.name}
          size={132}
          tone={upcoming ? '#c8102e' : '#16245c'}
          className="pointer-events-none absolute right-2 top-2 h-24 w-24 rotate-[-10deg] drop-shadow-[0_0_6px_rgb(255_255_255_/_0.9)] sm:right-3 md:static md:h-[132px] md:w-[132px] md:justify-self-end md:drop-shadow-none"
        />
      </article>
    </li>
  )
}

export default BookingCard
