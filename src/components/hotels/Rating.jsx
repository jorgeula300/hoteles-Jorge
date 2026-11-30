import Icon from '../shared/Icon'

const Rating = ({ value, count, size = 'sm' }) => {
  const big = size === 'lg'
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold tabular-nums text-seal ${big ? 'text-lg' : 'text-[15px]'}`}
      aria-label={`Calificación ${value.toFixed(1)} de 5${count ? `, ${count} reseñas` : ''}`}
    >
      <Icon name="star" size={big ? 20 : 16} filled className="text-stamp" />
      {value.toFixed(1).replace('.', ',')}
      {count != null && <span className="font-normal text-ink-soft">({count})</span>}
    </span>
  )
}

export default Rating
