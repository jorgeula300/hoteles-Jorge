# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters, hiring managers and fellow developers who open the project from Jorge's LinkedIn post or portfolio. They spend one to three minutes clicking through it to judge front-end skill: does it look like a real product, do the flows work, is the code clean.

Secondary (the fiction the demo plays out): a traveler browsing hotels by city and price, opening a hotel, booking dates, and later reviewing the stay.

## Product Purpose

A hotel-booking web app built as the final React project of the Academlo bootcamp. The original version depended on a Railway backend that is intermittently down (502), which left the site empty. The redesign turns it into a self-contained demo: same flows, fictional data, everything persisted in the browser, so anyone with the link can complete the full journey.

Success: a visitor from LinkedIn can search, open a hotel, "log in", book, see the booking in Mis reservas, review it and cancel it, without errors or empty screens, and the interface reads as a professional product.

## Positioning

A portfolio piece, not a commercial service. It proves Jorge can take a bootcamp CRUD app and ship it at product quality: routing, global state (Redux Toolkit), forms (react-hook-form), maps (pigeon-maps), protected routes.

## Operating Context

- Opened mostly on desktop from LinkedIn, also on phones inside the LinkedIn in-app browser.
- Deployed on GitHub Pages (HashRouter already in place).
- Shared through a LinkedIn before/after post.

## Capabilities and Constraints

- Flows to preserve: hotel list with search by name, filter by city and by price range; hotel detail with image gallery, map, description, reviews, other hotels in the same city; register and login; booking form (check-in/check-out); Mis reservas list with nights and subtotal, cancel booking, rate-and-comment modal; protected reservations route; logout.
- Demo mode only: no network calls to the old API. Fictional hotels, cities and reviews live in the code; users, session, bookings and reviews live in localStorage.
- Stack: React 18, Vite 5, Tailwind 3, Redux Toolkit, react-router 6 (HashRouter), react-hook-form, pigeon-maps.
- Language: Spanish (es-CO conventions; prices in USD as in the original data).

## Brand Commitments

- Name: delegated to Claude; the old "Hotels-App" name is retired. Chosen name: **Estadía**.
- Author credit to Jorge Luis Sánchez Mendoza must remain visible (footer).

## Evidence on Hand

- No real customers, bookings, ratings or partnerships. All hotels, reviews and people are fictional and must be labeled as demo data in the UI.
- Hotel photography: free-licence stock (Unsplash) only, verified to resolve.

## Product Principles

1. Every flow works end to end on a cold visit; no empty or broken states.
2. Honest demo: fictional data is labeled as such; no invented commercial claims.
3. Feels like a real booking product, not a tutorial exercise.
4. Fast on a phone over the LinkedIn in-app browser.

## Accessibility & Inclusion

WCAG 2.1 AA contrast, keyboard-operable controls, labeled form fields, visible focus.
