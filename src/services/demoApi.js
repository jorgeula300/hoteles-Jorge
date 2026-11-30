// API simulada: reemplaza al backend original. Los datos del catálogo viven en el
// código y lo que crea el visitante (usuarios, reservas, reseñas) en localStorage.
import { cities, hotels } from '../data/catalog'

const KEYS = {
  users: 'estadia.users',
  bookings: 'estadia.bookings',
  reviews: 'estadia.reviews',
}

export const DEMO_ACCOUNT = { email: 'demo@estadia.app', password: 'demo1234' }

const read = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value ?? fallback
  } catch {
    return fallback
  }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

// Pequeña latencia para que la demo se comporte como una API real.
const respond = (value, ms = 250) => new Promise((resolve) => setTimeout(() => resolve(value), ms))
const fail = (message, ms = 250) =>
  new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms))

const newId = () => Date.now() + Math.floor(Math.random() * 1000)
const DAY = 24 * 60 * 60 * 1000
const isoDay = (offsetDays) => new Date(Date.now() + offsetDays * DAY).toISOString().slice(0, 10)

// La cuenta demo viene con dos reservas para que "Mis reservas" nunca arranque vacía.
const ensureSeed = () => {
  const users = read(KEYS.users, [])
  if (users.some((u) => u.email === DEMO_ACCOUNT.email)) return
  const demoUser = { id: 1, firstName: 'Invitado', lastName: 'Demo', ...DEMO_ACCOUNT }
  write(KEYS.users, [...users, demoUser])
  write(KEYS.bookings, [
    ...read(KEYS.bookings, []),
    { id: 1, userId: 1, hotelId: 1, checkIn: isoDay(21), checkOut: isoDay(24), reviewed: false },
    { id: 2, userId: 1, hotelId: 9, checkIn: isoDay(-40), checkOut: isoDay(-36), reviewed: false },
  ])
}

const withCityAndReviews = (hotel) => {
  const extra = read(KEYS.reviews, []).filter((r) => r.hotelId === hotel.id)
  const reviews = [...extra, ...hotel.reviews]
  const rating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  return {
    ...hotel,
    city: cities.find((c) => c.id === hotel.cityId),
    reviews,
    rating: Math.round(rating * 10) / 10,
  }
}

const publicUser = ({ password, ...user }) => user

export const nightsBetween = (checkIn, checkOut) =>
  Math.round((new Date(checkOut) - new Date(checkIn)) / DAY)

export const demoApi = {
  getCities: () => respond(cities, 0),

  getHotels: () => respond(hotels.map(withCityAndReviews)),

  getHotel: (id) => {
    const hotel = hotels.find((h) => h.id === Number(id))
    return hotel ? respond(withCityAndReviews(hotel)) : fail('No encontramos ese hotel.')
  },

  register: ({ firstName, lastName, email, password }) => {
    ensureSeed()
    const users = read(KEYS.users, [])
    const normalized = email.trim().toLowerCase()
    if (users.some((u) => u.email === normalized)) {
      return fail('Ya existe una cuenta con ese correo. Inicia sesión.')
    }
    const user = { id: newId(), firstName: firstName.trim(), lastName: lastName.trim(), email: normalized, password }
    write(KEYS.users, [...users, user])
    return respond(publicUser(user))
  },

  login: ({ email, password }) => {
    ensureSeed()
    const user = read(KEYS.users, []).find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password,
    )
    return user ? respond(publicUser(user)) : fail('Correo o contraseña incorrectos.')
  },

  getBookings: (userId) => {
    const list = read(KEYS.bookings, [])
      .filter((b) => b.userId === userId)
      .map((b) => {
        const hotel = withCityAndReviews(hotels.find((h) => h.id === b.hotelId))
        const nights = nightsBetween(b.checkIn, b.checkOut)
        return { ...b, hotel, nights, total: nights * hotel.price }
      })
      .sort((a, b) => b.checkIn.localeCompare(a.checkIn))
    return respond(list)
  },

  createBooking: (userId, { hotelId, checkIn, checkOut }) => {
    if (nightsBetween(checkIn, checkOut) < 1) {
      return fail('La salida debe ser al menos un día después de la entrada.')
    }
    const booking = { id: newId(), userId, hotelId: Number(hotelId), checkIn, checkOut, reviewed: false }
    write(KEYS.bookings, [...read(KEYS.bookings, []), booking])
    return respond(booking)
  },

  deleteBooking: (userId, bookingId) => {
    write(
      KEYS.bookings,
      read(KEYS.bookings, []).filter((b) => !(b.id === bookingId && b.userId === userId)),
    )
    return respond(bookingId)
  },

  createReview: (user, { bookingId, hotelId, rating, comment }) => {
    const review = {
      id: newId(),
      hotelId,
      rating: Number(rating),
      comment: comment.trim(),
      author: `${user.firstName} ${user.lastName.charAt(0)}.`,
      createdAt: new Date().toISOString(),
    }
    write(KEYS.reviews, [review, ...read(KEYS.reviews, [])])
    write(
      KEYS.bookings,
      read(KEYS.bookings, []).map((b) => (b.id === bookingId ? { ...b, reviewed: true } : b)),
    )
    return respond(review)
  },
}
