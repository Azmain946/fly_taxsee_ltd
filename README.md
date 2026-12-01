# Fly Taxsee Aviation — Helicopter Booking (React)

Frontend prototype of a helicopter charter booking website for Bangladesh, built with **React (JavaScript)**, **Vite**, **Tailwind CSS** and **React Router**. All data is dummy data; bookings are saved in the browser's `localStorage`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home – hero, flight search, fleet, destinations, services, flight tracking, FAQ |
| `/charter` | Search results – compare helicopters with estimated price, sort and twin-engine filter |
| `/checkout/:aircraftId` | 3-step checkout – flight & schedule, passenger manifest (weight check, extras), payment (bKash / Nagad / Card / Bank) |
| `/booking/:ref` | Booking confirmation – download e-ticket, print, track, cancel |
| `/track` | Track a booking by reference (try `FT-8942`) or mobile number |
| `/account` | My Bookings |
| `/destinations`, `/experiences`, `/fleet`, `/about`, `/contact` | Content pages (quote request and contact forms included) |
| `/policy/:slug` | Terms, cancellation, safety and privacy policies |

## Project structure

```
src/
  components/   layout (header, footer), booking widgets, checkout, sections, ui
  context/      booking state (search + saved bookings) and toast notifications
  data/         dummy data: helipads, fleet, destinations, services, FAQs, policies
  hooks/        shared navigation actions
  pages/        one file per route
  utils/        pricing (distance, flight time, fare) and search helpers
```

Flight time and price are calculated from helipad coordinates, helicopter cruise speed and hourly rate, so every route combination works.

## Deploying

The app uses browser routing. `public/_redirects` (Netlify) and `vercel.json` (Vercel) send all routes to `index.html`.
