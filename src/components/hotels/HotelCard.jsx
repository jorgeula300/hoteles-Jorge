import { Link } from 'react-router-dom'
import { usd } from '../../utils/format'
import Rating from './Rating'

const HotelCard = ({ hotel }) => (
  <Link
    to={`/hotels/${hotel.id}`}
    className="group block rounded-lg bg-white p-2.5 shadow-card transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lift"
  >
    <div className="stamp"><div className="stamp-paper">
      <img
        src={hotel.images[0].url.replace('w=1200', 'w=640')}
        alt={`Fachada o habitación de ${hotel.name}`}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div></div>
    <div className="px-2 pb-2 pt-4">
      <h3 className="text-[21px] font-bold leading-tight tracking-[-0.01em] group-hover:text-post">
        {hotel.name}
      </h3>
      <p className="label mt-1.5 flex items-center gap-2 text-ink-soft">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: hotel.city.ink }} />
        {hotel.city.name} · {hotel.city.country}
      </p>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="tabular-nums">
          <span className="text-[26px] font-bold leading-none">{usd(hotel.price)}</span>
          <span className="ml-1 text-sm text-ink-soft">/ noche</span>
        </p>
        <Rating value={hotel.rating} count={hotel.reviews.length} />
      </div>
    </div>
  </Link>
)

export default HotelCard
