# Lisan Halab Product Scope

## Product Intent
Lisan Halab is a community-based Aleppo Arabic learning platform for diaspora learners, teachers, and contributors. The MVP focuses on collecting authentic phrases and audio, moderating them well, and letting learners build simple review habits.

## Included In MVP
- Public marketing pages and sample browsing
- Email/password and magic-link auth
- Learner and teacher onboarding
- Profile management fields relevant to diaspora context
- Phrase library with moderation state and source attribution
- Lessons made from ordered phrases
- Native audio and learner practice recording metadata
- Teacher contribution workflow with submission tracking
- Admin moderation queues and audit trail
- Favorites, progress tracking, and lightweight review scheduling
- Optional draft transcription behind a feature flag
- Learner-facing dashboard
- Learner-facing classroom
- Learner-facing progress map
- Learner-facing community hub layout

## Current Demoable Surfaces
- `/` marketing homepage
- `/lessons` and `/phrases` browse flows
- `/dashboard` learner overview
- `/classroom` lesson interaction surface
- `/progress-map` visual learning path concept
- `/community` community hub layout
- `/teacher` contributor workflow views
- `/moderation` admin review surfaces

These routes are intended to make the MVP demoable immediately, even before full backend setup is complete.

## Explicitly Excluded
- Payments
- Real-time forums, chat, or live community messaging
- Native mobile apps
- Automated pronunciation scoring
- Heavy AI features beyond optional internal draft transcription
- Scraping-heavy phrase acquisition

## MVP Tradeoffs
- The current UI favors clarity and seeded demoability over deep personalization.
- Audio upload UX is intentionally lightweight; signed uploads and browser recording exist, but advanced waveform editing is deferred.
- Moderation is implemented as simple queues and audit events rather than a complex review pipeline.
- Tags are represented lightly in the app layer and can be normalized further once real content operations stabilize.
- The learner dashboard, progress map, classroom, and community hub currently prioritize product direction and UX validation over fully dynamic content wiring.
- Some surfaces intentionally use placeholder or seeded copy to avoid inventing authoritative Aleppo linguistic facts before real teacher-reviewed content is available.
- The current shell branding is intentionally temporary while the visual identity is still being refined.

## Scope Guardrails
- Aleppo Arabic authenticity matters more than content volume.
- Moderation and contributor review matter more than AI automation.
- A simple, maintainable monolith matters more than architecture novelty.
- Demoability matters, but not at the cost of implying fake linguistic authority.
