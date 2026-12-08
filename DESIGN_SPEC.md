# Charcoal Fine Dining — Design & Engineering Blueprint

## 1. Brand & Business Overview
- **Business Name:** Charcoal Fine Dining (Specialty Restaurant & Cafe at Hotel Sarin Inn Heritage)
- **Address:** 14, Mahmoorganj Rd, Sant Raghuvar Nagar, Sigra, Varanasi, Uttar Pradesh 221010
- **Hours:** Open daily, 11:00 AM – 11:00 PM
- **Phone / WhatsApp:** +91 93369 29765
- **Email:** hotelsarininnvns@gmail.com
- **Key Offerings:** North Indian, Mughlai & Tandoor, Continental, Pan-Asian/Chinese, Artisanal Cafe & Mocktails, Delicacy Ice Cream Parlour, Dedicated Kids Zone, and Group Dining Packages starting at ₹799/- per plate (minimum 15 guests).
- **Verified Ratings:** 4.6 / 5 on Google Maps (2,869 reviews), Swiggy Dineout (4.6 / 5), EazyDiner (4.6 / 5), Justdial (4.5 / 5).

---

## 2. Visual System & Design Tokens

### Color Palette
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#161824` | Primary dark section backgrounds (Menu, FAQ, Hero base) |
| `--bg-navy` | `#1e202f` | Elevated dark cards, Group Dining banner, Info table |
| `--bg-slate` | `#252839` | Booking bar, primary dark headings on light surfaces |
| `--bg-footer` | `#11131d` | Footer & deep contrast anchor |
| `--bg-ivory` | `#fdfdfd` | Editorial story & gallery light surfaces |
| `--bg-alabaster` | `#f4f5f7` | Alternating light experience section |
| `--gold` | `#cfa97a` | Primary accent, borders, script eyebrows, active icons, primary CTA |
| `--gold-light` | `#e0be89` | Hover highlight, subtle borders, table headings |
| `--gold-muted` | `#a89481` | Secondary muted form icons & captions |
| `--text-light` | `#f5f3ef` | Primary text on dark backgrounds |
| `--text-muted-dark` | `#b8bcc8` | Secondary copy on dark backgrounds |
| `--text-dark` | `#252839` | Headings on light backgrounds |
| `--text-body-light` | `#4a4e5e` | Body copy on light backgrounds |

### Typography (Google Fonts)
- **Display & Headings:** `Playfair Display` (weights 400, 500, 600, 700) — H1 `clamp(2.4rem, 5vw, 4.2rem)`, H2 `clamp(1.85rem, 3.2vw, 2.65rem)`, H3 `1.35rem`.
- **Calligraphic Accents:** `Great Vibes` (400) — Section eyebrows (`1.9rem–2.25rem`, `#cfa97a`).
- **UI & Body:** `Open Sans` (400, 500, 600, 700) — `15px` base body, `1.7` line-height, uppercase tracked eyebrows (`0.14em`), `tabular-nums` for prices and timings.

---

## 3. Layout, Sections & Responsive Breakpoints
- **Container Max-Width:** `1200px` with `24px` horizontal gutter (`16px` on `< 640px`).
- **Header:** Fixed top bar (`88px` desktop, translucent `rgba(22, 24, 36, 0.45)` -> `72px` solid `rgba(22, 24, 36, 0.95)` + `backdrop-filter: blur(12px)` on scroll). Collapses cleanly to an accessible mobile drawer at `<= 992px`.
- **Section Sequence:**
  1. Full-bleed atmospheric Hero (`interior-ambient.jpg`) + verified rating pill + CTAs
  2. Interactive Table Reservation Bar (Date, Meal Slot, Adults/Children stepper, Occasion -> WhatsApp booking)
  3. Our Culinary Story (`#fdfdfd`, 2-column split + offset `#cfa97a` framed `3:2` interior photo)
  4. Dining Experiences (`#f4f5f7`, 3-column venue cards)
  5. Curated Menu Highlights (`#161824`, interactive category tabs + signature plate spotlights)
  6. Group Dining Promo Banner (`#1e202f`, ₹799+/plate, min 15 guests)
  7. Why Choose Charcoal (`interior-booths.jpg` parallax + 4 frosted-glass pillars)
  8. Visual Gallery (`#fdfdfd`, filterable grid + accessible keyboard lightbox)
  9. Guest Reviews & Interactive FAQ Accordion + At-a-Glance Table (`#161824`)
  10. Location, Directions & Footer (`#11131d`)
- **Breakpoints:** `1200px` (container padding), `992px` (mobile nav drawer, 2-col -> 1-col grids), `768px` (stacked booking bar & gallery adjustments), `576px` (compact spacing & floating dock positioning).

---

## 4. Animations & Interactions
- **Scroll Reveals:** `IntersectionObserver` adds `.is-visible` (`0.65s cubic-bezier(0.22, 1, 0.36, 1)` translate + fade); disabled automatically under `prefers-reduced-motion: reduce`.
- **Hover Transitions:** `0.3s ease` card elevation (`translateY(-6px)`), gold border highlight, and image subtle scale (`scale(1.04)`).
- **Interactive Controls:** Sticky header state, guest count stepper popover, live menu category tabs, gallery category filter, keyboard-accessible lightbox modal, collapsible FAQ accordion, and pre-filled WhatsApp booking URL builder.
- **GitHub Pages Readiness:** 100% static HTML/CSS/JS using relative paths (`./css/...`, `./js/...`, `./assets/images/...`) and `.nojekyll`.
