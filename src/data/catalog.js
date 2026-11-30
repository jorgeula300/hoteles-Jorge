// Catálogo ficticio para el modo demo. Hoteles, direcciones y reseñas son inventados;
// las fotos son de Unsplash (licencia libre).

const photo = (id) => `https://images.unsplash.com/photo-${id}?w=1200&q=70&auto=format&fit=crop`

export const cities = [
  { id: 1, name: 'Cartagena', country: 'Colombia', ink: '#c8102e' },
  { id: 2, name: 'Santa Marta', country: 'Colombia', ink: '#0b7a7a' },
  { id: 3, name: 'Medellín', country: 'Colombia', ink: '#2a7a5a' },
  { id: 4, name: 'Ciudad de México', country: 'México', ink: '#2457d6' },
  { id: 5, name: 'Buenos Aires', country: 'Argentina', ink: '#b07d00' },
  { id: 6, name: 'Lima', country: 'Perú', ink: '#7a3e9d' },
]

const guests = [
  'Valentina R.', 'Andrés M.', 'Camila P.', 'Santiago G.', 'Mariana L.', 'Felipe O.',
  'Daniela C.', 'Juan Pablo H.', 'Lucía F.', 'Mateo V.', 'Isabella T.', 'Tomás A.',
]

const comments = {
  5: [
    'Todo impecable. El personal nos ayudó con cada detalle y la cama es de las mejores que he probado.',
    'La ubicación es perfecta para recorrer a pie. Volvería sin pensarlo.',
    'El desayuno vale la estadía completa. Habitación amplia y silenciosa.',
    'Llegamos tarde y aun así nos recibieron con una sonrisa. Muy recomendado.',
  ],
  4: [
    'Muy buen hotel, solo el wifi fallaba un poco en la noche.',
    'Habitación cómoda y limpia. La piscina se llena los fines de semana.',
    'Excelente relación calidad-precio. El check-in tardó algo más de lo esperado.',
    'Lindo diseño y buena atención. Pediría más opciones en el desayuno.',
  ],
  3: [
    'Correcto para una noche. La habitación daba a la calle y había ruido.',
    'Bien ubicado, pero el baño necesita mantenimiento.',
  ],
}

// Genera reseñas estables (siempre las mismas) a partir de una lista de notas.
const makeReviews = (hotelId, ratings) =>
  ratings.map((rating, i) => ({
    id: hotelId * 100 + i,
    hotelId,
    rating,
    author: guests[(hotelId * 3 + i) % guests.length],
    comment: comments[rating][(hotelId + i) % comments[rating].length],
    createdAt: new Date(Date.UTC(2026, (hotelId + i * 2) % 10, 3 + ((hotelId * 7 + i * 5) % 24))).toISOString(),
  }))

const raw = [
  {
    id: 1, cityId: 1, name: 'Casa Baluarte', price: 186,
    address: 'Calle del Santísimo 8-21, Centro Histórico',
    lat: 10.4236, lng: -75.5503,
    images: ['1522798514-97ceb8c4f1c8', '1590490360182-c33d57733427', '1584622650111-993a426fbf0a'],
    description: 'Casona colonial restaurada a dos cuadras de la muralla. Diecisiete habitaciones alrededor de un patio con palmas, techos altos de madera y una terraza en la azotea para ver el atardecer sobre el Caribe.',
    ratings: [5, 5, 4, 5, 4],
  },
  {
    id: 2, cityId: 1, name: 'Getsemaní Patio', price: 79,
    address: 'Calle de la Sierpe 29-48, Getsemaní',
    lat: 10.4206, lng: -75.5455,
    images: ['1600011689032-8b628b8a8747', '1611892440504-42a792e24d32', '1505693416388-ac5ce068fe85'],
    description: 'Hotel pequeño en el barrio más vivo de Cartagena, rodeado de murales y plazas. Piscina de agua salada, desayuno local incluido y bicicletas para salir a recorrer.',
    ratings: [4, 4, 3, 5],
  },
  {
    id: 3, cityId: 1, name: 'Bocagrande Azul', price: 142,
    address: 'Carrera 1 # 9-120, Bocagrande',
    lat: 10.3997, lng: -75.5583,
    images: ['1568084680786-a84f91d1153c', '1631049307264-da0ec9d70304', '1576675784201-0e142b423952'],
    description: 'Torre frente al mar con vista abierta a la bahía. Habitaciones con balcón, dos piscinas y acceso directo a la playa.',
    ratings: [4, 5, 4],
  },
  {
    id: 4, cityId: 2, name: 'Taganga Bahía', price: 88,
    address: 'Carrera 1 # 18-05, Taganga',
    lat: 11.267, lng: -74.19,
    images: ['1561501900-3701fa6a0864', '1505693416388-ac5ce068fe85', '1578683010236-d716f9a3f461'],
    description: 'Hostal boutique sobre la bahía de Taganga, punto de partida para bucear y llegar en lancha al Parque Tayrona.',
    ratings: [4, 5, 4, 4],
  },
  {
    id: 5, cityId: 2, name: 'Palomino Selva', price: 132,
    address: 'Vía Troncal del Caribe km 72, Palomino',
    lat: 11.247, lng: -73.56,
    images: ['1520250497591-112f2f40a3f4', '1563911302283-d2bc129e7570', '1596394516093-501ba68a0ba6'],
    description: 'Cabañas entre la selva y el río, a cinco minutos de la playa. Ideal para desconectarse: no hay televisores, sí hay hamacas.',
    ratings: [5, 5, 5, 4],
  },
  {
    id: 6, cityId: 2, name: 'Rodadero Resort', price: 214,
    address: 'Carrera 4 # 11-40, El Rodadero',
    lat: 11.201, lng: -74.228,
    images: ['1571896349842-33c89424de2d', '1540541338287-41700207dee6', '1582719478250-c89cae4dc85b'],
    description: 'Resort todo incluido con piscina infinita, spa y tres restaurantes. El más completo de la zona para viajar en familia.',
    ratings: [5, 4, 4, 5, 3],
  },
  {
    id: 7, cityId: 3, name: 'Envigado Verde', price: 92,
    address: 'Calle 37 Sur # 43-12, Envigado',
    lat: 6.17, lng: -75.587,
    images: ['1596394516093-501ba68a0ba6', '1618773928121-c32242e63f39', '1629140727571-9b5c6f6267b4'],
    description: 'Hotel de montaña con terrazas abiertas al valle de Aburrá. Clima de eterna primavera y café de origen en cada habitación.',
    ratings: [5, 4, 5],
  },
  {
    id: 8, cityId: 3, name: 'El Poblado Lofts', price: 121,
    address: 'Carrera 35 # 8A-47, El Poblado',
    lat: 6.2088, lng: -75.5671,
    images: ['1578683010236-d716f9a3f461', '1595576508898-0ad5c879a061', '1584622650111-993a426fbf0a'],
    description: 'Lofts con cocina equipada en la zona gastronómica de Provenza. Escritorio amplio y fibra óptica para quienes viajan trabajando.',
    ratings: [4, 4, 5, 4],
  },
  {
    id: 9, cityId: 4, name: 'Roma Norte 214', price: 134,
    address: 'Colima 214, Roma Norte',
    lat: 19.417, lng: -99.16,
    images: ['1544124499-58912cbddaad', '1559599238-308793637427', '1587874522487-fe10e954d035'],
    description: 'Edificio porfiriano convertido en hotel de diseño. A pasos de cafés, galerías y del Parque México.',
    ratings: [5, 5, 4, 4, 5],
  },
  {
    id: 10, cityId: 4, name: 'Coyoacán Jardín', price: 109,
    address: 'Francisco Sosa 312, Coyoacán',
    lat: 19.35, lng: -99.162,
    images: ['1564501049412-61c2a3083791', '1505693416388-ac5ce068fe85', '1590490360182-c33d57733427'],
    description: 'Casa con jardín y alberca en una calle empedrada del sur de la ciudad, cerca del Museo Frida Kahlo y del mercado.',
    ratings: [4, 5, 4],
  },
  {
    id: 11, cityId: 5, name: 'Palermo Soho Suites', price: 118,
    address: 'Honduras 4762, Palermo Soho',
    lat: -34.588, lng: -58.43,
    images: ['1611892440504-42a792e24d32', '1631049307264-da0ec9d70304', '1629140727571-9b5c6f6267b4'],
    description: 'Suites con balcón en el corazón de Palermo, entre tiendas de diseño, parrillas y bares. Desayuno con medialunas recién hechas.',
    ratings: [4, 5, 4, 4],
  },
  {
    id: 12, cityId: 5, name: 'San Telmo Casona', price: 96,
    address: 'Defensa 1072, San Telmo',
    lat: -34.621, lng: -58.373,
    images: ['1582719478250-c89cae4dc85b', '1618773928121-c32242e63f39', '1584622650111-993a426fbf0a'],
    description: 'Casona de 1890 con patio y escalera de mármol, a una cuadra de la feria de antigüedades del domingo.',
    ratings: [4, 3, 4, 5],
  },
  {
    id: 13, cityId: 6, name: 'Barranco Mirador', price: 104,
    address: 'Jirón Ayacucho 271, Barranco',
    lat: -12.149, lng: -77.021,
    images: ['1584132967334-10e028bd69f7', '1595576508898-0ad5c879a061', '1576675784201-0e142b423952'],
    description: 'Hotel bohemio junto al Puente de los Suspiros, con terraza de madera mirando al Pacífico.',
    ratings: [4, 4, 5],
  },
  {
    id: 14, cityId: 6, name: 'Miraflores Acantilado', price: 158,
    address: 'Malecón de la Reserva 615, Miraflores',
    lat: -12.131, lng: -77.03,
    images: ['1551918120-9739cb430c6d', '1587874522487-fe10e954d035', '1559599238-308793637427'],
    description: 'Piscina infinita sobre el acantilado de la Costa Verde y habitaciones con ventanal al mar. A diez minutos de los mejores restaurantes de Lima.',
    ratings: [5, 5, 4, 5],
  },
]

export const hotels = raw.map(({ ratings, images, ...hotel }) => ({
  ...hotel,
  images: images.map((id, i) => ({ id: hotel.id * 10 + i, url: photo(id) })),
  reviews: makeReviews(hotel.id, ratings),
}))
