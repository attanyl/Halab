# Lisan Halab

Lisan Halab is a community-first Aleppo Arabic learning MVP for diaspora learners, teachers, contributors, and moderators. It centers authentic phrase collection, native-speaker audio, teacher-led lessons, and moderation-backed publishing instead of trying to be a generic Arabic app.

## What The Product Is
- A single Next.js App Router application
- Supabase-backed auth, Postgres, storage, and RLS
- English-first UI with Arabic content support and RTL rendering where needed
- A maintainable MVP optimized for fast product validation

## Current Product Surfaces
- Public marketing and browse pages for lessons and phrases
- Learner app shell with dashboard, classroom, progress map, and community hub
- Teacher contribution flows for phrase and lesson submission
- Admin moderation queues for phrases, lessons, and audio
- Seeded fallback mode so the app stays demoable before Supabase is fully connected

## Core Learner Routes
- `/dashboard`
- `/classroom`
- `/progress-map`
- `/community`
- `/lessons`
- `/phrases`
- `/favorites`

## Local Setup
1. Install dependencies:
   `pnpm install`
2. Copy environment variables:
   `Copy-Item .env.example .env.local`
3. Fill in Supabase credentials and app URL.
4. Start the app:
   `pnpm dev`

If you are using the Supabase local stack, run:

```bash
supabase start
supabase db reset
```

## Required Environment Variables
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL`
- `OPENAI_API_KEY` optional
- `ENABLE_TRANSCRIPTION=false` by default

## Supabase Migrations
Run the schema migration:

```bash
supabase db push
```

If you prefer applying the generated SQL directly:

```bash
supabase migration up
```

## Seed Data
Seed the local database:

```bash
supabase db reset
```

This loads:
- 1 admin user
- 2 teacher users
- 3 learner users
- 10 sample phrases
- 3 sample lessons
- sample moderation, progress, and audio data

Seed user password for all seeded auth users:

```text
Passw0rd!
```

Example seeded emails:
- `admin@lisanhalab.test`
- `mariam@lisanhalab.test`
- `fadi@lisanhalab.test`
- `rana@lisanhalab.test`
- `samer@lisanhalab.test`
- `lina@lisanhalab.test`

## Suggested Demo Walkthrough
Once the app is running, a fast MVP walkthrough is:

1. Open `/` and review the marketing page.
2. Visit `/dashboard` to see the learner shell.
3. Visit `/classroom` to preview the lesson interaction surface.
4. Visit `/progress-map` to view the visual progression concept.
5. Visit `/community` to review the community hub layout.
6. Visit `/teacher` and `/moderation` to inspect contributor and admin workflows.

## Running Tests
Unit tests:

```bash
pnpm test:unit
```

End-to-end smoke tests:

```bash
pnpm test:e2e
```

Combined:

```bash
pnpm test
```

## Netlify Deployment
This project targets Netlify with Next.js App Router and OpenNext support.

1. Create a Supabase project and apply migrations.
2. Add the required environment variables in Netlify.
3. Connect the repo to Netlify.
4. Deploy with:

```bash
pnpm build
```

`netlify.toml` is intentionally minimal to stay close to zero-config deployment.

## MVP Tradeoffs
- The app includes a seeded fallback mode so pages still render before Supabase is connected.
- Authentication and onboarding flows are implemented with straightforward server actions, not a custom auth abstraction layer.
- Audio recording is intentionally lightweight and does not include waveform editing or pronunciation scoring.
- Optional transcription is a clean adapter behind a feature flag and is not required for any core user flow.
- Some learner-facing surfaces currently use seeded placeholder copy where live community or lesson data is not yet wired.
- The app shell branding currently uses a temporary placeholder mark while logo treatment is still being finalized.

## Project Structure
- `app/` Next.js routes and route handlers
- `src/components/` UI and feature components
- `src/lib/services/` domain services
- `src/lib/validators/` Zod schemas
- `supabase/migrations/` SQL migrations and RLS
- `supabase/seed.sql` seeded demo data
- `tests/` Vitest and Playwright coverage

## Troubleshooting
If local development starts returning `500` errors after a failed build or interrupted dev session, clear the Next cache and restart:

```bash
Remove-Item -Recurse -Force .next
pnpm dev
```

If port `3000` is already in use, stop the existing process or run:

```bash
pnpm dev -- --port 3001
```

If you are running on Windows with OneDrive-backed folders, cache or lockfile issues can occasionally affect `.next`. A clean restart usually resolves it.

## Exact Commands To Run
Local development:

```bash
pnpm install
Copy-Item .env.example .env.local
supabase db reset
pnpm dev
```

Quality checks:

```bash
pnpm lint
pnpm typecheck
pnpm test
```

Production build:

```bash
pnpm build
```

Netlify deploy:

```bash
netlify env:set NEXT_PUBLIC_SUPABASE_URL "your-url"
netlify env:set NEXT_PUBLIC_SUPABASE_ANON_KEY "your-anon-key"
netlify env:set SUPABASE_SERVICE_ROLE_KEY "your-service-role-key"
netlify env:set NEXT_PUBLIC_APP_URL "https://your-site.netlify.app"
netlify deploy --build
```
