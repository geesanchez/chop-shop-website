# The Chop Shop Website Architecture

## Goal
Deliver a modern multi-page marketing site that stays isolated from the existing queue system, while preserving one Booksy business-level booking flow.

## Runtime Model
- Framework: Next.js App Router (React + TypeScript)
- Hosting target: Vercel (`*.vercel.app` initially)
- Architecture pattern: Static-first content pages with shared shell and typed content source

## Isolation Strategy
- Marketing site codebase is independent from queue app codebase.
- Queue actions are linked externally from `/queue` route.
- Booking is handled via single Booksy business URL through shared `BooksyButton` component.

## Information Architecture
- `/` Home
- `/services` Services and service descriptions
- `/barbers` Team overview
- `/gallery` Visual showcase tiles (easy to replace with real photos)
- `/visit` Address, hours, and contact
- `/queue` Walk-in queue entry and utility links
- `/book` Server redirect to Booksy URL

## Source of Truth
Business data lives in `src/content/site.ts`:
- Address
- Phone
- Hours
- External links (Booksy, Queue, Maps)
- Service entries, team entries, and gallery tile metadata

This allows content updates without structural code edits.

## Component Boundaries
- `src/components/site-header.tsx` navigation and top CTA
- `src/components/site-footer.tsx` location, hours, and actions
- `src/components/booksy-button.tsx` single booking CTA logic
- `src/components/page-hero.tsx` reusable route intro section

## Design System
- Global tokens in `src/app/globals.css` (color, spacing, shadows, radius)
- Mobile-first layout with breakpoint enhancements
- Shared button/card/hero patterns to keep consistency across routes
- Motion supports `prefers-reduced-motion`

## Security Baseline
`next.config.ts` sets response headers:
- `Content-Security-Policy`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`

## Deploy Flow (Vercel)
1. Push repo to GitHub
2. Import project in Vercel
3. Build command: `npm run build`
4. Output: Next.js default
5. Deploy to generated `*.vercel.app` URL
