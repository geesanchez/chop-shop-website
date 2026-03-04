# The Chop Shop Marketing Site

Modern multi-page React website for The Chop Shop, built with Next.js and designed to stay isolated from the existing queue app.

## Routes
- `/` Home
- `/services`
- `/barbers`
- `/gallery`
- `/visit`
- `/queue`
- `/book` (redirects to Booksy)

## Source of Truth
Business content and external links are centralized in:
- `src/content/site.ts`

Update this file to change:
- Address
- Phone
- Hours
- Booksy link
- Queue links
- Services/team/gallery content

## Run Locally
```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Verify
```bash
npm run lint
npm run build
```

## Deployment (Vercel)
Deploy this folder as a standard Next.js project. Initial deployment can use the default `*.vercel.app` domain.

## Architecture
See:
- `docs/site-architecture.md`
