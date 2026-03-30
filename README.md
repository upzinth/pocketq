# PocketQ

PocketQ is a Next.js starter for building a PocketQ-style all-in-one web platform with:

- SEO-first marketing pages
- Supabase Auth with role-aware access
- Queue management flows backed by real database writes
- Analytics dashboard demo
- Blog and SEO content system backed by Supabase
- JSON-first content and operational defaults

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Auth + Database
- JSON-based content defaults

## Environment

Copy `.env.example` to `.env.local` if needed.

```bash
NEXT_PUBLIC_SUPABASE_URL=https://kdtbzupqzjfqiimuaoap.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Main routes

- `/` - marketing landing page
- `/features` - product capabilities
- `/industries` - industry pages
- `/pricing` - pricing page
- `/faq` - FAQ page
- `/contact` - contact page
- `/login` - auth entry point
- `/blog` - Supabase-backed blog listing
- `/blog/[slug]` - SEO article detail page
- `/app` - internal app hub
- `/app/queue` - queue operations with live ticket writes
- `/dashboard` - analytics dashboard demo with live queue counts
- `/admin` - protected admin workspace for roles, queue actions, and blog publishing

## JSON-first data

Structured JSON lives under `data/json/`.

- `site/` - SEO defaults and public site content
- `config/` - queue types, counters, site page metadata
- `queues/` - queue snapshot state
- `workflows/` - workflow definitions
- `analytics/` - daily reports and predictions

## API routes

- `/api/site`
- `/api/queue`
- `/api/analytics`

## Notes

This starter now uses Supabase for auth, roles, queue tickets, queue events, and blog posts, while still keeping structured marketing and configuration content in JSON.

The first user who signs up is automatically assigned the `admin` role so you can access `/admin` without manual bootstrapping.

If you want to continue hardening this project, the next recommended steps are realtime subscriptions, email verification UX, storage-backed media uploads, and a stronger design system closer to the production PocketQ brand.
