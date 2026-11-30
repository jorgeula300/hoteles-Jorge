import { useId } from 'react'
import { parseDay } from '../../utils/format'

const monthDay = (iso) =>
  parseDay(iso)
    .toLocaleDateString('es-CO', { day: '2-digit', month: 'short' })
    .replace('.', '')
    .toUpperCase()

// Matasellos circular: la firma visual de una reserva confirmada.
const Postmark = ({ checkIn, checkOut, city = 'ESTADÍA', size = 132, className = '', tone = '#c8102e' }) => {
  const id = useId().replace(/:/g, '')
  const year = parseDay(checkIn).getFullYear()

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      role="img"
      aria-label={`Matasellos: del ${monthDay(checkIn)} al ${monthDay(checkOut)} de ${year}`}
      className={className}
      style={{ color: tone }}
    >
      <defs>
        <path id={`ring-${id}`} d="M70 70 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0" />
      </defs>
      <g fill="none" stroke="currentColor" opacity="0.9">
        <circle cx="70" cy="70" r="64" strokeWidth="2.5" />
        <circle cx="70" cy="70" r="38" strokeWidth="1.5" />
      </g>
      <text fill="currentColor" opacity="0.9" fontFamily="'Barlow Condensed', sans-serif" fontWeight="600" fontSize="11.5" textLength="308" lengthAdjust="spacing">
        <textPath href={`#ring-${id}`} startOffset="0">
          {`${city.toUpperCase()} · CONFIRMADA · `}
        </textPath>
      </text>
      <g fill="currentColor" fontFamily="'Barlow Condensed', sans-serif" fontWeight="600" textAnchor="middle" opacity="0.92">
        <text x="70" y="62" fontSize="15">{monthDay(checkIn)}</text>
        <text x="70" y="80" fontSize="15">{monthDay(checkOut)}</text>
        <text x="70" y="94" fontSize="9.5" letterSpacing="1.5">{year}</text>
      </g>
      <path d="M58 68.5h24" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
    </svg>
  )
}

export default Postmark
