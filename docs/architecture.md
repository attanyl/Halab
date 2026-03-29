# Lisan Halab Architecture

## System Overview
Lisan Halab is a single Next.js App Router application backed by Supabase Auth, Postgres, Storage, and Row Level Security. The product keeps marketing pages, learner experience, teacher contribution workflows, and admin moderation in one maintainable codebase. Server components handle read-heavy pages, server actions handle form workflows, and small service modules isolate domain logic.

The current app is split into two major UI modes:
- A public-facing marketing and browse layer for homepage, about, lessons, and phrases
- A learner-oriented product shell for `/dashboard`, `/classroom`, `/progress-map`, and `/community`

This lets the marketing site stay lightweight while the in-app experience behaves more like a focused learning product.

## Why Single-App Architecture
The MVP optimizes for validation speed and maintainability. A single app avoids duplicated auth logic, API orchestration overhead, deployment drift, and cross-service moderation complexity. Aleppo phrase curation, learner practice, and moderation are tightly coupled workflows, so a monolith is the clearer choice at this stage.

## Data Model Summary
Core entities are `profiles`, `phrases`, `lessons`, `audio_recordings`, `contributions`, `phrase_progress`, `lesson_progress`, and `moderation_events`. Join tables `phrase_category_links` and `lesson_phrases` keep the content model normalized. `audio_recordings` supports canonical native audio, approved variants, and learner attempts. `contributions` plus `moderation_events` provide simple auditability without extra workflow engines.

At the app layer, seeded sample data mirrors these entities closely enough that the UI can render before Supabase is configured. This is intentional for fast demos, UI iteration, and local product validation.

## Auth And RLS Approach
Supabase Auth manages email/password and magic-link sign-in. User roles live in `profiles.role`, with `admin` assigned only through seed/admin operations. RLS is the primary authorization layer:

- Public users can read approved phrases, lessons, and public media only.
- Learners can only mutate their own profile, enrollments, progress, favorites, and learner recordings.
- Teachers can create and read their own phrase, lesson, and native-audio submissions.
- Admins can moderate all content, review contributions, and inspect audit events.

Helper SQL functions `is_admin` and `is_teacher` centralize role checks so policies stay readable.

In local fallback mode, the UI still renders using seeded sample users and content. That fallback is only for demoability and interface development; real authorization remains database-enforced once Supabase is active.

## Storage Layout
- `avatars/<user-id>/...`
- `phrase-audio/<teacher-or-admin-managed paths>`
- `learner-recordings/<user-id>/...`
- `lesson-assets/<teacher-managed paths>`

Storage policies mirror database permissions. Public buckets are limited to content that is safe to expose; learner recordings remain private by default.

## Moderation Workflow
Teachers and contributors create phrases, lessons, and audio as `pending_review`. Each submission is mirrored into `contributions`, giving contributors a status feed. Admins review queues under `/moderation`, update the target entity, and append `moderation_events` for audit history. Approved phrases and lessons become publicly visible immediately after moderation.

The moderation model intentionally stays simple:
- content entity holds the authoritative status
- contributions track submission state for contributor-facing visibility
- moderation events provide lightweight auditability

There is no separate workflow engine or external queueing system in the MVP.

## UI Architecture
The learner-facing product shell currently uses:
- a fixed left rail for primary navigation
- a compact sticky top bar for page title, search, and account actions
- route-specific content surfaces for dashboard, classroom, progress map, and community

The public site uses a separate top-header layout so marketing pages are not forced into the denser learner shell.

This split keeps the codebase simple while supporting very different interaction modes in one app.

## Operational Notes
- The project currently targets Windows-friendly local development, but `.next` cache files can occasionally be sensitive to OneDrive or interrupted dev sessions.
- `next.config.ts` pins `outputFileTracingRoot` to this repo to avoid workspace-root confusion when multiple lockfiles exist elsewhere on the machine.
- The app currently uses a temporary placeholder brand mark in the shell while logo treatment is still in flux.

## Future Roadmap
Mobile app:
The current domain model can support a future React Native or Expo client using the same Supabase backend and RLS model.

AI pronunciation scoring:
The MVP intentionally stops at optional draft transcription. A future scoring system should stay non-authoritative, be benchmarked with native-speaker review, and likely live behind a separate feature flag plus explicit learner consent.

Community features:
The current `/community` route is a product-shell surface and layout prototype rather than a live forum system. If community posting is added later, it should reuse existing moderation and profile primitives rather than introducing a separate social subsystem too early.
