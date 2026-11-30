---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: ["src/pages"]
---

# Surface: Estadía web app (all routes)

Scope: the whole SPA (src/), mode Operate. Audience: recruiters and developers arriving from LinkedIn, plus the fictional traveler. Task: browse, filter, open a hotel, log in, book, manage bookings, review. Constraints: demo mode, localStorage only, Spanish, GitHub Pages.

## Direction contract

THESIS: Estadía treats every booking as a confirmed airmail dispatch. It refuses the white Booking clone with coral pills and the dark gold luxury opposite.

OWN-WORLD: Airmail envelope. Cool blue-tinted paper ground (#f4f6fb), navy ink (#16245c) shell, airmail red (#c8102e) for primary action, stamp gold (#e8b21c) and postal green (#2a7a5a) for ratings/confirmation. Barlow for text and numbers (tabular), Barlow Condensed uppercase tracked for labels. Each city owns a fixed ink. Photos sit in perforated stamp frames at one shared 4:3 ratio.

STORY: The visitor sees a real hotel catalog, filters by city and price, opens a hotel, signs in with a demo account, books dates, and finds the booking postmarked in Mis reservas, where they can review or cancel it.

FIRST VIEWPORT: Navy header with chevron airmail strip under it; left rail 280px with search, city filter chips with ink dots and counts, price range; right: H1 count of hotels, "Datos de demostración" dashed label, 3-column grid of stamp-framed hotel cards with city, name, price, rating. Primary action: the card itself, opening the hotel.

FORM: Por avión, position 4 of 7 on the grounded list. seed:ab71d16212d8cac4. Signature move: chevron border + circular postmark carrying check-in/check-out on the confirmed booking (booking panel and Mis reservas). Raises: city inks (transit), registered 4:3 stamp plates (botanical), scale-contrast hierarchy (specimen).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
