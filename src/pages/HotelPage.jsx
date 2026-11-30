import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Map, Marker } from 'pigeon-maps'
import { demoApi } from '../services/demoApi'
import Gallery from '../components/hotel/Gallery'
import BookingPanel from '../components/hotel/BookingPanel'
import ReviewList from '../components/hotel/ReviewList'
import HotelCard from '../components/hotels/HotelCard'
import Rating from '../components/hotels/Rating'
import Icon from '../components/shared/Icon'

const HotelPage = () => {
  const { id } = useParams()
  const [hotel, setHotel] = useState(null)
  const [error, setError] = useState('')
  const allHotels = useSelector((state) => state.hotels.list)

  useEffect(() => {
    let active = true
    setHotel(null)
    setError('')
    window.scrollTo(0, 0)
    demoApi
      .getHotel(id)
      .then((h) => active && setHotel(h))
      .catch((err) => active && setError(err.message))
    return () => {
      active = false
    }
  }, [id])

  if (error) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="text-3xl font-bold">{error}</h1>
        <p className="mt-2 text-ink-soft">Puede que el enlace esté mal escrito o que el hotel ya no esté en el catálogo.</p>
        <Link to="/" className="btn-ink mt-6">Ver todos los hoteles</Link>
      </div>
    )
  }

  if (!hotel) {
    return (
      <div className="mx-auto max-w-[1320px] px-5 pt-10 md:px-8" aria-busy="true" aria-label="Cargando hotel">
        <div className="h-5 w-40 animate-pulse rounded bg-line/60" />
        <div className="mt-4 h-10 w-80 max-w-full animate-pulse rounded bg-line/60" />
        <div className="mt-8 aspect-[4/3] max-w-3xl animate-pulse rounded bg-line/60" />
      </div>
    )
  }

  const neighbors = allHotels.filter((h) => h.cityId === hotel.cityId && h.id !== hotel.id)

  return (
    <article className="mx-auto max-w-[1320px] px-5 pt-8 md:px-8">
      <Link to={`/?ciudad=${hotel.cityId}`} className="inline-flex items-center gap-1 text-[15px] font-semibold text-ink-soft hover:text-ink">
        <Icon name="left" size={18} /> Hoteles en {hotel.city.name}
      </Link>

      <header className="mt-4">
        <h1 className="text-[38px] font-bold leading-[1.02] tracking-[-0.03em] md:text-[56px]">{hotel.name}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px]">
          <span className="flex items-center gap-2 font-semibold">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: hotel.city.ink }} />
            {hotel.city.name}, {hotel.city.country}
          </span>
          <Rating value={hotel.rating} count={hotel.reviews.length} />
          <span className="flex items-center gap-1.5 text-ink-soft"><Icon name="pin" size={17} /> {hotel.address}</span>
        </div>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
        <div className="min-w-0 space-y-14">
          <Gallery images={hotel.images} name={hotel.name} />

          <section aria-labelledby="about-title">
            <h2 id="about-title" className="text-2xl font-bold tracking-[-0.01em]">Sobre el hotel</h2>
            <p className="mt-3 max-w-[65ch] text-[17px] leading-relaxed">{hotel.description}</p>
          </section>

          <section aria-labelledby="map-title">
            <h2 id="map-title" className="text-2xl font-bold tracking-[-0.01em]">Ubicación</h2>
            <p className="mt-1 text-ink-soft">{hotel.address}, {hotel.city.name}</p>
            <div className="mt-4 overflow-hidden rounded-lg border border-line">
              <Map height={340} defaultCenter={[hotel.lat, hotel.lng]} defaultZoom={14} metaWheelZoom>
                <Marker width={44} anchor={[hotel.lat, hotel.lng]} color={hotel.city.ink} />
              </Map>
            </div>
          </section>

          <ReviewList hotel={hotel} />
        </div>

        <aside aria-label="Reservar" className="lg:order-none">
          <div className="lg:sticky lg:top-28">
            <BookingPanel hotel={hotel} />
          </div>
        </aside>
      </div>

      {neighbors.length > 0 && (
        <section aria-labelledby="more-title" className="mt-20 border-t border-line pt-12">
          <h2 id="more-title" className="text-2xl font-bold tracking-[-0.01em]">Más hoteles en {hotel.city.name}</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {neighbors.map((h) => (
              <li key={h.id}><HotelCard hotel={h} /></li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}

export default HotelPage
