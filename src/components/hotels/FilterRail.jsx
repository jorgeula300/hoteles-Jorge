import { useForm } from 'react-hook-form'
import Icon from '../shared/Icon'

const FilterRail = ({ cities, counts, total, query, onQuery, cityId, onCity, price, onPrice }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    values: { from: price.from || '', to: Number.isFinite(price.to) ? price.to : '' },
  })

  const applyPrice = ({ from, to }) =>
    onPrice({ from: from === '' ? 0 : Number(from), to: to === '' ? Infinity : Number(to) })

  const clearPrice = () => {
    reset({ from: '', to: '' })
    onPrice({ from: 0, to: Infinity })
  }

  const priceActive = price.from > 0 || Number.isFinite(price.to)

  return (
    <div className="space-y-7">
      <label className="relative block">
        <span className="sr-only">Buscar hotel por nombre</span>
        <Icon name="search" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Buscar hotel por nombre"
          className="field pl-10"
        />
      </label>

      <fieldset>
        <legend className="label mb-2 text-ink-soft">Ciudad</legend>
        <ul className="space-y-0.5">
          {[{ id: null, name: 'Todas las ciudades' }, ...cities].map((city) => {
            const active = cityId === city.id
            return (
              <li key={city.id ?? 'all'}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCity(city.id)}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-[15px] font-medium transition-colors ${
                    active ? 'bg-ink text-white' : 'text-ink hover:bg-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {city.ink && <span className="h-2.5 w-2.5 rounded-full ring-2 ring-white/70" style={{ background: city.ink }} />}
                    {city.name}
                  </span>
                  <span className={`tabular-nums text-sm ${active ? 'text-white/75' : 'text-ink-soft'}`}>
                    {city.id ? counts[city.id] ?? 0 : total}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </fieldset>

      <form onSubmit={handleSubmit(applyPrice)} noValidate>
        <fieldset>
          <legend className="label mb-2 text-ink-soft">Precio por noche (USD)</legend>
          <div className="grid grid-cols-2 gap-2">
            <label className="block">
              <span className="mb-1 block text-sm text-ink-soft">Desde</span>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                placeholder="0"
                aria-invalid={errors.from ? 'true' : 'false'}
                className="field tabular-nums"
                {...register('from', { min: 0 })}
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-ink-soft">Hasta</span>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                placeholder="Sin límite"
                aria-invalid={errors.to ? 'true' : 'false'}
                className="field tabular-nums"
                {...register('to', {
                  min: 0,
                  validate: (to, { from }) => to === '' || from === '' || Number(to) >= Number(from),
                })}
              />
            </label>
          </div>
          {(errors.to || errors.from) && (
            <p className="mt-2 text-sm text-post" role="alert">El precio máximo debe ser mayor que el mínimo.</p>
          )}
          <div className="mt-3 flex gap-2">
            <button className="btn-ink flex-1 !py-2">Aplicar</button>
            {priceActive && (
              <button type="button" onClick={clearPrice} className="btn-ghost !py-2">Quitar</button>
            )}
          </div>
        </fieldset>
      </form>
    </div>
  )
}

export default FilterRail
