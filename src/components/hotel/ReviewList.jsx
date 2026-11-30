import Icon from '../shared/Icon'
import Rating from '../hotels/Rating'
import { plural } from '../../utils/format'

const reviewDate = (iso) =>
  new Date(iso).toLocaleDateString('es-CO', { month: 'long', year: 'numeric' })

const ReviewList = ({ hotel }) => {
  const breakdown = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: hotel.reviews.filter((r) => r.rating === stars).length,
  }))

  return (
    <section aria-labelledby="reviews-title" className="grid gap-8 md:grid-cols-[220px_1fr]">
      <div>
        <h2 id="reviews-title" className="text-2xl font-bold tracking-[-0.01em]">Reseñas</h2>
        <div className="mt-3"><Rating value={hotel.rating} size="lg" /></div>
        <p className="text-ink-soft">{plural(hotel.reviews.length, 'reseña', 'reseñas')}</p>
        <ul className="mt-4 space-y-1.5">
          {breakdown.map(({ stars, count }) => (
            <li key={stars} className="flex items-center gap-2 text-sm tabular-nums">
              <span className="w-3 text-ink-soft">{stars}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <span className="block h-full rounded-full bg-seal" style={{ width: `${(count / hotel.reviews.length) * 100}%` }} />
              </span>
              <span className="w-4 text-right text-ink-soft">{count}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="divide-y divide-line">
        {hotel.reviews.map((review) => (
          <li key={review.id} className="py-5 first:pt-0">
            <div className="flex items-center justify-between gap-4">
              <p className="flex items-center gap-2 font-semibold">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-sm text-white">
                  {review.author.charAt(0)}
                </span>
                {review.author}
              </p>
              <span className="flex items-center gap-0.5 text-stamp" aria-label={`${review.rating} de 5 estrellas`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Icon key={i} name="star" size={15} filled={i < review.rating} className={i < review.rating ? '' : 'text-line'} />
                ))}
              </span>
            </div>
            <p className="mt-2 max-w-[65ch] leading-relaxed">{review.comment}</p>
            <p className="mt-1.5 text-sm text-ink-soft">{reviewDate(review.createdAt)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ReviewList
