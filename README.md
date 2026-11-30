# Estadía · Reserva hoteles en Latinoamérica

Demo de una app de reservas de hoteles hecha con React. Proyecto final del bootcamp de Academlo, rediseñado en noviembre de 2026.

**Demo en vivo:** https://jorgeula300.github.io/hoteles-Jorge/
Entra con el botón **"Entrar con la cuenta demo"** en la pantalla de inicio de sesión.

![Antes y después del rediseño](docs/linkedin/antes-despues.png)

## Qué se puede hacer

- Buscar hoteles por nombre, filtrar por ciudad y rango de precio, ordenar por calificación o precio.
- Ver el detalle de cada hotel: galería, descripción, mapa, reseñas y otros hoteles en la misma ciudad.
- Registrarse e iniciar sesión.
- Reservar fechas y recibir la confirmación con su matasellos.
- Ver, calificar y cancelar reservas en **Mis reservas** (ruta protegida).

## Modo demo (sin backend)

La versión original consumía una API en Railway que dejó de estar disponible. Ahora todo funciona sin servidor:

- El catálogo (14 hoteles en 6 ciudades, con reseñas) es **ficticio** y vive en `src/data/catalog.js`. Las fotos son de Unsplash.
- `src/services/demoApi.js` imita la API: usuarios, sesión, reservas y reseñas se guardan en `localStorage`.
- La cuenta demo trae dos reservas de ejemplo para que **Mis reservas** nunca empiece vacía.

## Tecnologías

React 18 · Redux Toolkit · React Router 6 (HashRouter) · React Hook Form · Tailwind CSS 3 · pigeon-maps · Vite 5. Se publica en GitHub Pages con GitHub Actions (`.github/workflows/deploy.yml`).

## Ejecutar en local

```bash
npm install
npm run dev
```

## Diseño

El sistema visual ("Por avión": papel azulado, tinta azul marino, rojo de correo aéreo, marcos de sello perforados y matasellos) está documentado en `DESIGN.md`. El contexto de producto está en `PRODUCT.md`.

---

Diseño y desarrollo: Jorge Luis Sánchez Mendoza.
