const usdFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'narrowSymbol',
  maximumFractionDigits: 0,
})

export const usd = (value) => usdFormatter.format(value)

// Las fechas llegan como "AAAA-MM-DD"; se leen en hora local para no correr un día.
export const parseDay = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const shortDate = (iso) =>
  parseDay(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }).replace('.', '')

export const longDate = (iso) =>
  parseDay(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })

export const todayISO = () => {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export const addDays = (iso, days) => {
  const d = parseDay(iso)
  d.setDate(d.getDate() + days)
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`
