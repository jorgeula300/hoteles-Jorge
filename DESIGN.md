---
name: Estadía
description: A hotel-booking demo where every confirmed stay arrives as an airmail dispatch.
colors:
  paper: "#f4f6fb"
  line: "#d5dbec"
  ink: "#16245c"
  ink-soft: "#4a5684"
  ink-deep: "#0d1840"
  post: "#c8102e"
  post-dark: "#a10c24"
  post-tint: "#fbe9ec"
  stamp: "#e8b21c"
  seal: "#2a7a5a"
  seal-tint: "#e5f2ec"
  sheet: "#ffffff"
typography:
  display:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow Condensed, Barlow, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.12em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-md: "32px"
  grid-gap: "24px"
  column-gap: "40px"
  container: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.post}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.post-dark}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-ink-hover:
    backgroundColor: "{colors.ink-deep}"
  button-ghost:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  field:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  city-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  hotel-card:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.lg}"
    padding: "10px"
  header-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    height: "64px"
---

# Design System: Estadía

## Overview

**Creative North Star: "Por avión"**

Estadía is dressed as airmail correspondence. The ground is cool, blue-tinted letter paper; the shell is printed in navy ink; the one urgent color is airmail red, reserved for the action that sends something. Hotel photographs are mounted as postage stamps with perforated edges, and a confirmed booking is marked the way a letter is: a chevron envelope border and a circular postmark carrying the check-in and check-out dates.

Density is that of a working catalog, not a brochure: a left filter rail, a three-column card grid, tabular prices. Hierarchy comes from scale contrast inside one family (Barlow bold at 44 to 56px against 15px body) and from a condensed, tracked uppercase label voice that plays the role of printed postal type. The system rejects the white Booking clone with coral pills and the dark-gold luxury opposite.

**Key Characteristics:**
- Cool paper ground, navy ink shell, airmail red for primary action only.
- Every hotel photo sits in a perforated stamp frame at a shared 4:3 ratio.
- Each city owns one fixed ink, shown as a dot beside its name everywhere.
- Chevron airmail stripe under the header; the full chevron border and postmark mark confirmed bookings only.
- One family (Barlow), two voices: bold sentence-case headings and condensed uppercase labels.

## Colors

Postal stationery: a cool paper and navy ink base with red, gold and green borrowed from airmail envelopes, stamps and seals.

### Primary
- **Airmail Red** (post): primary actions (book, sign in, publish review, confirm cancel), the focus ring, the text caret, invalid field borders, error text, and the upcoming-booking postmark. Darkens to **Franked Red** (post-dark) on hover; **Red Wash** (post-tint) backs destructive confirmations.

### Secondary
- **Navy Ink** (ink): all body text, the header bar, the active city chip, secondary solid buttons (Apply, Rate stay), text selection, and the postmark of past stays. **Night Ink** (ink-deep) is its hover state.

### Tertiary
- **Stamp Gold** (stamp): rating stars, the envelope logomark, and the active nav underline. Decorative and iconic only; never body text on light grounds.
- **Postal Green** (seal): rating numerals and confirmation states ("Reseña publicada"), on **Seal Wash** (seal-tint) when it needs a ground.

### Neutral
- **Airmail Paper** (paper): page background and inset form panels.
- **Sheet White** (sheet): cards, fields, footer, the booking panel.
- **Faded Ink** (ink-soft): secondary text, labels, meta lines, placeholders (at 80%).
- **Ruled Line** (line): field borders, dividers, empty-state dashed frames.

### City Inks
Data-level colors, one per city, stored with the city in the catalog (not theme tokens): Cartagena #c8102e, Santa Marta #0b7a7a, Medellín #2a7a5a, Ciudad de México #2457d6, Buenos Aires #b07d00, Lima #7a3e9d. They appear only as a 10px dot beside the city name.

### Named Rules
**The One Red Rule.** Airmail red means "send": a primary action, an error, or a live postmark. It never decorates headings or backgrounds.

**The Fixed Ink Rule.** A city's ink never changes between screens and never becomes a surface fill; it is a dot, nothing larger.

## Typography

**Display Font:** Barlow (with system-ui, sans-serif)
**Label Font:** Barlow Condensed (with Barlow, system-ui)

**Character:** A plain, slightly industrial grotesque used at two extremes: tight bold headings and condensed uppercase labels that read like printed postal type. Both are self-hosted (Barlow 400/500/600/700, Condensed 500/600).

### Hierarchy
- **Display** (700, 38px mobile / 56px desktop, 1.02, -0.03em): hotel name on the hotel page.
- **Headline** (700, 34px / 44px, 1.05, -0.025em): page H1s (result count, Mis reservas); auth titles use 32px.
- **Title** (700, 21 to 24px, tight, -0.01em): section headings, card hotel names, booking names.
- **Body** (400 to 600, 15px, base line-height): running text, list items, meta; 17px for lead copy.
- **Label** (600, 13px, 0.12em, uppercase, Barlow Condensed): legends, field captions, city/country meta lines, nav (at 14px), demo badge. Meta labels sit below the heading they describe, never above it. On the hotel page the city appears in the meta row under the H1 as 15px semibold sentence case with its ink dot.
- **Numerals**: prices at 26px bold, always `tabular-nums`; ratings and counts tabular too.

### Named Rules
**The Postal Label Rule.** Uppercase appears only in the condensed label voice; headings stay sentence case.

**The Tabular Figures Rule.** Every price, count, rating and date number uses tabular figures.

**The Heading-First Rule.** A heading leads its block; the label meta line (city, status) follows it. No label line sits above a heading.

## Layout

A centered container (1320px max) with 20px gutters on mobile and 32px from md. The catalog uses a 264px left rail plus fluid content from lg (40px column gap); below lg the rail collapses behind a "Buscar y filtrar" toggle. Card grids step 1 / 2 (sm) / 3 (xl) columns with a 24px gap. The header is sticky: a 64px navy bar with a 7px chevron stripe beneath. Vertical rhythm leans on 8px multiples (pt-10 to pt-12 page tops, mt-8 between heading block and grid, mt-24 before the footer). Reading measures are capped (max-w-md/lg on forms, 460px auth card).

## Elevation & Depth

Low, ink-tinted ambient shadow on white sheets laid over paper. Depth is a response to interest: cards lift 2px and deepen their shadow on hover. Stamps get a hairline drop-shadow that reads as a printed edge rather than a lift.

### Shadow Vocabulary
- **Card rest** (`0 1px 2px rgb(22 36 92 / 0.06), 0 6px 18px -8px rgb(22 36 92 / 0.18)`): hotel cards and resting sheets.
- **Card lift** (`0 2px 4px rgb(22 36 92 / 0.08), 0 16px 32px -12px rgb(22 36 92 / 0.28)`): hover state.
- **Stamp edge** (`drop-shadow(0 0 0.75px rgb(22 36 92 / 0.6)) drop-shadow(0 1px 2px rgb(22 36 92 / 0.14))`): perforated frames.
- **Button glow** (`0 1px 3px rgb(125 10 28 / 0.35)`): the primary button only; a soft red-tinted shadow, never a hard offset lip.

### Named Rules
**The Ink-Tinted Shadow Rule.** Shadows are tinted navy (22 36 92), never neutral black.

## Shapes

Gently rounded rectangles: 6px for buttons, fields and chips; 8px for cards and empty states; 4px for small badges; full circles only for city dots and the postmark. Two signature silhouettes break the rectangle: the perforated stamp edge (4px holes every 14px, masked) around every photo, and the -45deg red / paper / navy chevron band used as a 7px strip under the header and as a full 7px border on confirmed bookings. Dashed 1.5px borders mean "provisional or empty": the demo-data badge, the demo-account button, empty states.

## Components

### Buttons
Compact and solid, with a 1px press-down on active.
- **Shape:** gently rounded (6px), 10px 16px, semibold, 150ms transition.
- **Primary:** Airmail Red with white text and a soft red-tinted shadow; hover Franked Red.
- **Ink:** Navy Ink, hover Night Ink; for secondary commits (apply filter, rate stay).
- **Ghost:** white with a 1.5px Ruled Line border, navy text; hover border darkens to Faded Ink.
- **Focus:** 2px Airmail Red outline, 2px offset. Disabled: 60% opacity.

### City Chips
- **Style:** full-width rail rows, 15px medium, ink dot (10px) left, tabular count right.
- **State:** active fills Navy Ink with white text; inactive hovers to white. `aria-pressed` carries state.

### Hotel Card
- **Corner Style:** 8px, white sheet, 10px inner padding, card-rest shadow.
- **Content:** stamp-framed 4:3 photo, 21px bold name (turns red on hover), label meta line with city dot beneath it, 26px tabular price with "/ noche", rating at right.
- **Hover:** lifts 2px, card-lift shadow, photo scales to 1.03 over 500ms.

### Inputs / Fields
- **Style:** white, 1.5px Ruled Line border, 6px radius, 15px text, Airmail Red caret.
- **Focus:** border turns Navy Ink (plus the global red focus outline on keyboard focus).
- **Error:** border turns Airmail Red; message in red 14px below with `role="alert"`.

### Navigation
- **Style:** navy bar, envelope logomark in Stamp Gold beside the bold 26px wordmark; links in the 14px label voice at 75% white, full white on hover.
- **Active:** Stamp Gold 2px underline.
- **Mobile:** menu toggle opens a stacked list of 18px semibold links with a full-width primary sign-in.

### Postmark (signature)
A circular SVG cancel: two rings, the city and "CONFIRMADA" set around the outer ring, check-in and check-out dates (Barlow Condensed 600) in the center with the year beneath, rotated -10deg. Airmail Red for upcoming stays, Navy Ink for past ones. On confirmation it lands with a 450ms scale-and-rotate stamp after the panel arrives (500ms rise), both on `cubic-bezier(0.16, 1, 0.3, 1)`. Always paired with the chevron border. Sizes: 120px on the booking panel, 132px in Mis reservas from md, 96px overlapping the card's top-right corner on mobile (with a soft white halo so it stays legible over content).

### Confirmed Booking Card
White sheet inside the full chevron border; stamp photo, title, label status line beneath it, a two-column definition list (entry, exit, nights, total), inline review form or red-wash cancel confirmation, postmark at right.

## Do's and Don'ts

### Do:
- **Do** mount every hotel photo in the perforated stamp frame at 4:3.
- **Do** keep Airmail Red (#c8102e) for primary actions, errors and live postmarks.
- **Do** show a city's ink dot beside its name wherever the city is named.
- **Do** reserve the full chevron border and postmark for confirmed bookings.
- **Do** use tabular figures for every number.
- **Do** tint shadows navy and keep them low.
- **Do** label fictional data with the dashed "Datos de demostración" badge.

### Don't:
- **Don't** use coral pill buttons on a white page; that is the retired look.
- **Don't** go dark with gold accents; this world is daylight paper.
- **Don't** put the chevron border on anything that is not a confirmed booking (the header strip is the only other chevron).
- **Don't** set headings in uppercase; uppercase belongs to the condensed label voice.
- **Don't** put a label line above a heading; meta follows the heading.
- **Don't** give buttons a hard offset shadow; the primary glow is soft (0 1px 3px).
- **Don't** use Stamp Gold for text on light grounds.
- **Don't** fill surfaces with city inks.
