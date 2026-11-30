import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { cities } from '../data/catalog'
import HotelCard from '../components/hotels/HotelCard'
import FilterRail from '../components/hotels/FilterRail'
import Icon from '../components/shared/Icon'
import { plural } from '../utils/format'

const sorters = {
  recommended: (a, b) => b.rating - a.rating || b.reviews.length - a.reviews.length,
  priceAsc: (a, b) => a.price - b.price,
  priceDesc: (a, b) => b.price - a.price,
}

const HomePage = () => {
  const { list: hotels, status } = useSelector((state) => state.hotels)
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [price, setPrice] = useState({ from: 0, to: Infinity })
  const [sort, setSort] = useState('recommended')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const cityId = params.get('ciudad') ? Number(params.get('ciudad')) : null
  const city = cities.find((c) => c.id === cityId)

  const setCity = (id) => {
    setParams(id ? { ciudad: String(id) } : {})
    setFiltersOpen(false)
  }

  const counts = useMemo(
    () => hotels.reduce((acc, h) => ({ ...acc, [h.cityId]: (acc[h.cityId] ?? 0) + 1 }), {}),
    [hotels],
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return hotels
      .filter((h) => !cityId || h.cityId === cityId)
      .filter((h) => !q || h.name.toLowerCase().includes(q))
      .filter((h) => h.price >= price.from && h.price <= price.to)
      .sort(sorters[sort])
  }, [hotels, cityId, query, price, sort])

  const resetAll = () => {
    setQuery('')
    setPrice({ from: 0, to: Infinity })
    setCity(null)
  }

  const rail = (
    <FilterRail
      cities={cities}
      counts={counts}
      total={hotels.length}
      query={query}
      onQuery={setQuery}
      cityId={cityId}
      onCity={setCity}
      price={price}
      onPrice={setPrice}
    />
  )

  return (
    <div className="mx-auto grid max-w-[1320px] gap-10 px-5 pt-10 md:px-8 lg:grid-cols-[264px_1fr] lg:pt-12">
      <aside aria-label="Filtros" className="hidden lg:block">
        <div className="sticky top-28">{rail}</div>
      </aside>

      <section aria-labelledby="results-title" className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <h1 id="results-title" className="text-[34px] font-bold leading-[1.05] tracking-[-0.025em] md:text-[44px]">
              {status === 'ready' ? plural(results.length, 'hotel', 'hoteles') : 'Hoteles'}
              {city ? ` en ${city.name}` : ' disponibles'}
            </h1>
            <p className="mt-2 text-[17px] text-ink-soft">
              Reserva en segundos y recibe tu confirmación sellada en Mis reservas.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="label rounded border-[1.5px] border-dashed border-post px-2.5 py-1 text-post">
              Datos de demostración
            </span>
            <label className="flex items-center gap-2 text-[15px]">
              <span className="text-ink-soft">Ordenar</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="field !w-auto !py-2 pr-8">
                <option value="recommended">Mejor calificados</option>
                <option value="priceAsc">Precio: menor a mayor</option>
                <option value="priceDesc">Precio: mayor a menor</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-6 lg:hidden">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            aria-expanded={filtersOpen}
            className="btn-ghost w-full justify-between"
          >
            <span className="flex items-center gap-2"><Icon name="filter" /> Buscar y filtrar</span>
            <span className="text-sm font-normal text-ink-soft">{city ? city.name : 'Todas las ciudades'}</span>
          </button>
          {filtersOpen && <div className="mt-3 rounded-lg border border-line bg-paper p-4">{rail}</div>}
        </div>

        {status !== 'ready' ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true" aria-label="Cargando hoteles">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="rounded-lg bg-white p-2.5 shadow-card">
                <div className="aspect-[4/3] animate-pulse rounded bg-line/60" />
                <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-line/60" />
                <div className="mt-3 h-6 w-3/4 animate-pulse rounded bg-line/60" />
              </div>
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="mt-8 rounded-lg border-[1.5px] border-dashed border-line bg-white px-6 py-14 text-center">
            <p className="text-xl font-bold">Ningún hotel coincide con esos filtros.</p>
            <p className="mt-2 text-ink-soft">Prueba con otra ciudad, un rango de precio más amplio o borra la búsqueda.</p>
            <button onClick={resetAll} className="btn-ink mt-6">Ver todos los hoteles</button>
          </div>
        ) : (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((hotel) => (
              <li key={hotel.id}><HotelCard hotel={hotel} /></li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default HomePage
