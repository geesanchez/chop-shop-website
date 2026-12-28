# The Chop Shop website

The public site for The Chop Shop, a barbershop in Watsonville, CA. It shows the services, prices and barbers, then sends people to book an appointment or join the walk-in line.

**Live:** [thechopshopwatsonville.com](https://thechopshopwatsonville.com)

<img src="docs/images/home.jpg" width="760" alt="The home page, with the headline &quot;Walk in looking good. Walk out looking better.&quot;, buttons to book or join the walk-in queue, and a photo of the shop window.">

## What it does

| Page | What's there |
|---|---|
| `/` | Photos, reviews, and how booking and walk-ins work |
| `/services` | Services and starting prices |
| `/barbers` | Each barber's specialties and how to book them |
| `/gallery` | Photos of the shop |
| `/queue` | How the walk-in line works, with a link to join it |
| `/visit` | Address, phone, hours and a map link |
| `/book` | Goes straight to the shop's Booksy page |

Appointments run on Booksy. The walk-in line is a separate app I built, [chopshop-walkins](https://github.com/geesanchez/chopshop-walkins).

## How it's built

Every page is static, and there's no database. The address, phone, hours, links, prices and barbers live in one typed file, [`src/content/site.ts`](src/content/site.ts). To add a barber, you add one entry there, and their card, the barber count and the page's search description update on their own. A new price shows up on the services page and in the structured data.

**The decision I'd explain first:** this site and the queue are separate projects. The queue handles phone numbers and a live line. This site is words and photos. Keeping them apart means a change here can't break the line while the shop is open, and this site never sees customers' names or phone numbers. The cost is that the shop's address and hours are typed in both.

### Accessibility

- The phone menu takes keyboard focus when it opens, keeps it there, closes with Escape and hands focus back to the button. The page behind it can't be reached until it closes.
- The photo slider announces the photo you land on, not every photo you swipe past.
- The scrolling reviews have a pause button, and screen readers hear each review once.
- Animations switch off for people whose device asks for less motion.
- Buttons are at least 44 pixels tall, so they're easy to tap.

### Search, speed and security

- Structured data tells search engines this is a barbershop, with its location, hours and prices.
- Every page has its own title, description and canonical address. There's a sitemap and a share image.
- Photos are served as AVIF or WebP, sized for the screen.
- Security headers, including a content security policy, are set in [`next.config.ts`](next.config.ts).

## Tech stack

| Part | What it uses |
|---|---|
| App | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Hand-written CSS with custom properties, no framework |
| Tests | Node's built-in test runner |
| Analytics | Vercel Web Analytics |
| Hosting | Vercel |

## Setup

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/geesanchez/chop-shop-website.git
cd chop-shop-website
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). It runs without any keys. To point the queue links at another address, such as a local copy of the queue, set `NEXT_PUBLIC_QUEUE_URL`.

### Tests

```bash
npm test
npm run lint
```

There are 10 tests. They read the source and fail if a fix is undone, such as the pause button on the reviews, the map link that finds the shop by name, or a barber's own booking link.

## Roadmap

Not built yet:

- One list for the shop's hours. The structured data and the `/queue` page still repeat them.
- One list for the photos. The slider and the gallery page each keep their own.
- Browser tests for the phone menu and the photo slider.

## License

All rights reserved. The source is public to read and isn't licensed for reuse.
