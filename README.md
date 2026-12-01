# Sekko Sushi

Bilingual Next.js 16 landing page for Sekko Sushi in Almada. Portuguese is served at `/` and English at `/en`. The language toggle remembers the visitor’s preference in a cookie.

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Vercel configuration

Import this directory as a Next.js project and add the applicable values from `.env.example` to the project’s server-side environment.

- `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` enable the legal-link lookup. Give the key read access to the relevant fields for `restaurants.id = 'sekkosushi'` through the project’s Supabase permissions. Set `terms_and_conditions_url` and `privacy_policy_url` on that row. Pages revalidate every five minutes and omit unavailable links.
- `SITE_URL` sets the production origin for canonicals, language alternates, and sharing metadata. It defaults to the Vercel production hostname when available.

## Content

Edit restaurant details and links in `lib/restaurant.ts`, translations in `lib/translations.ts`, and the gallery photo lists in `lib/photos.ts`. The two hero sources live in `public/images` and are configured in `components/Hero.tsx`.

Customer reviews, first-name attributions, and Portuguese translations are in `lib/reviews.ts`.

Booking buttons open `/reservation`, which embeds the Intelis widget configured in `lib/restaurant.ts`.
