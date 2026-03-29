create extension if not exists "pgcrypto";

create type public.app_role as enum ('learner', 'teacher', 'admin');
create type public.contributor_verification_status as enum ('unverified', 'pending', 'verified');
create type public.review_status as enum ('draft', 'pending_review', 'approved', 'rejected');
create type public.audio_status as enum ('pending_review', 'approved', 'rejected');
create type public.lesson_difficulty as enum ('beginner', 'intermediate', 'advanced');
create type public.recording_type as enum ('canonical_native', 'native_variant', 'learner_attempt');
create type public.contribution_type as enum ('new_phrase', 'phrase_edit', 'lesson_create', 'lesson_edit', 'audio_upload');
create type public.contribution_status as enum ('pending_review', 'approved', 'rejected', 'changes_requested');
create type public.lesson_progress_status as enum ('not_started', 'in_progress', 'completed');
create type public.source_type as enum ('community_contributed', 'teacher_curated', 'admin_seeded');
create type public.moderation_action as enum ('approved', 'rejected', 'changes_requested');

create or replace function public.is_admin(user_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = user_id and role = 'admin'
  );
$$;

create or replace function public.is_teacher(user_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = user_id and role in ('teacher', 'admin')
  );
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  display_name text not null,
  role public.app_role not null default 'learner',
  bio text,
  city_of_residence text,
  family_origin text,
  avatar_path text,
  is_from_aleppo boolean not null default false,
  contributor_verification_status public.contributor_verification_status not null default 'unverified',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.phrase_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique
);

create table if not exists public.phrases (
  id uuid primary key default gen_random_uuid(),
  arabic_text text not null,
  transliteration text not null,
  english_translation text not null,
  usage_note text,
  register text not null,
  source_type public.source_type not null default 'community_contributed',
  status public.review_status not null default 'draft',
  canonical_phrase_id uuid references public.phrases(id) on delete set null,
  created_by uuid not null references public.profiles(id) on delete restrict,
  approved_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.phrase_category_links (
  phrase_id uuid not null references public.phrases(id) on delete cascade,
  category_id uuid not null references public.phrase_categories(id) on delete cascade,
  primary key (phrase_id, category_id)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  difficulty public.lesson_difficulty not null default 'beginner',
  status public.review_status not null default 'draft',
  created_by uuid not null references public.profiles(id) on delete restrict,
  approved_by uuid references public.profiles(id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.lesson_phrases (
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  phrase_id uuid not null references public.phrases(id) on delete cascade,
  sort_order integer not null default 0,
  primary key (lesson_id, phrase_id)
);

create table if not exists public.audio_recordings (
  id uuid primary key default gen_random_uuid(),
  phrase_id uuid references public.phrases(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete cascade,
  owner_user_id uuid references public.profiles(id) on delete set null,
  recording_type public.recording_type not null,
  storage_bucket text not null,
  storage_path text not null,
  mime_type text not null,
  duration_ms integer,
  file_size_bytes bigint,
  transcript_draft text,
  status public.audio_status not null default 'pending_review',
  created_at timestamptz not null default timezone('utc', now()),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles(id) on delete set null,
  check ((phrase_id is not null) or (lesson_id is not null))
);

create table if not exists public.contributions (
  id uuid primary key default gen_random_uuid(),
  contributor_user_id uuid not null references public.profiles(id) on delete cascade,
  contribution_type public.contribution_type not null,
  target_entity_type text,
  target_entity_id uuid,
  status public.contribution_status not null default 'pending_review',
  reviewer_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, lesson_id)
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status public.lesson_progress_status not null default 'not_started',
  progress_percent integer not null default 0 check (progress_percent >= 0 and progress_percent <= 100),
  last_interacted_at timestamptz,
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, lesson_id)
);

create table if not exists public.phrase_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  phrase_id uuid not null references public.phrases(id) on delete cascade,
  is_saved boolean not null default false,
  practice_count integer not null default 0,
  last_practiced_at timestamptz,
  ease_score numeric(4,2),
  next_review_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, phrase_id)
);

create table if not exists public.moderation_events (
  id uuid primary key default gen_random_uuid(),
  reviewer_user_id uuid not null references public.profiles(id) on delete restrict,
  entity_type text not null,
  entity_id uuid not null,
  action public.moderation_action not null,
  notes text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  note text,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_phrases_status on public.phrases(status);
create index if not exists idx_lessons_status on public.lessons(status);
create index if not exists idx_phrases_arabic_text on public.phrases(arabic_text);
create index if not exists idx_lessons_slug on public.lessons(slug);
create index if not exists idx_profiles_username on public.profiles(username);
create index if not exists idx_audio_recordings_status on public.audio_recordings(status);
create index if not exists idx_contributions_status on public.contributions(status);
create index if not exists idx_phrase_progress_review_queue on public.phrase_progress(user_id, next_review_at);

alter table public.profiles enable row level security;
alter table public.phrases enable row level security;
alter table public.phrase_categories enable row level security;
alter table public.phrase_category_links enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_phrases enable row level security;
alter table public.audio_recordings enable row level security;
alter table public.contributions enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.phrase_progress enable row level security;
alter table public.moderation_events enable row level security;
alter table public.waitlist_signups enable row level security;

create policy "profiles are public to approved app users"
on public.profiles for select
using (true);

create policy "users update own profile"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id and role <> 'admin');

create policy "users insert own profile"
on public.profiles for insert
with check (auth.uid() = id and role in ('learner', 'teacher'));

create policy "admins manage profiles"
on public.profiles for all
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

create policy "public read approved phrases"
on public.phrases for select
using (
  status = 'approved'
  or created_by = auth.uid()
  or public.is_admin(auth.uid())
);

create policy "teachers create phrases"
on public.phrases for insert
with check (
  auth.uid() = created_by
  and public.is_teacher(auth.uid())
  and status in ('draft', 'pending_review')
);

create policy "teachers update own phrases before approval"
on public.phrases for update
using (created_by = auth.uid() or public.is_admin(auth.uid()))
with check (
  (
    created_by = auth.uid()
    and status in ('draft', 'pending_review', 'rejected')
    and approved_by is null
  )
  or public.is_admin(auth.uid())
);

create policy "public read phrase categories"
on public.phrase_categories for select
using (true);

create policy "public read phrase category links"
on public.phrase_category_links for select
using (true);

create policy "teachers manage phrase links"
on public.phrase_category_links for all
using (public.is_teacher(auth.uid()))
with check (public.is_teacher(auth.uid()));

create policy "public read approved lessons"
on public.lessons for select
using (
  status = 'approved'
  or created_by = auth.uid()
  or public.is_admin(auth.uid())
);

create policy "teachers create lessons"
on public.lessons for insert
with check (
  auth.uid() = created_by
  and public.is_teacher(auth.uid())
  and status in ('draft', 'pending_review')
);

create policy "teachers update own lessons before approval"
on public.lessons for update
using (created_by = auth.uid() or public.is_admin(auth.uid()))
with check (
  (
    created_by = auth.uid()
    and status in ('draft', 'pending_review', 'rejected')
    and approved_by is null
  )
  or public.is_admin(auth.uid())
);

create policy "public read lesson phrase links for approved lessons"
on public.lesson_phrases for select
using (true);

create policy "teachers manage lesson phrase links"
on public.lesson_phrases for all
using (public.is_teacher(auth.uid()))
with check (public.is_teacher(auth.uid()));

create policy "read approved audio and own learner attempts"
on public.audio_recordings for select
using (
  status = 'approved'
  or owner_user_id = auth.uid()
  or public.is_admin(auth.uid())
  or (
    public.is_teacher(auth.uid())
    and owner_user_id = auth.uid()
  )
);

create policy "teachers and learners create audio"
on public.audio_recordings for insert
with check (
  (
    recording_type = 'learner_attempt'
    and owner_user_id = auth.uid()
  )
  or (
    recording_type in ('canonical_native', 'native_variant')
    and public.is_teacher(auth.uid())
    and owner_user_id = auth.uid()
  )
  or public.is_admin(auth.uid())
);

create policy "admins update audio moderation"
on public.audio_recordings for update
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

create policy "contributors read own contributions"
on public.contributions for select
using (contributor_user_id = auth.uid() or public.is_admin(auth.uid()));

create policy "contributors create own contributions"
on public.contributions for insert
with check (contributor_user_id = auth.uid() or public.is_admin(auth.uid()));

create policy "admins update contributions"
on public.contributions for update
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

create policy "users manage own enrollments"
on public.enrollments for all
using (user_id = auth.uid() or public.is_admin(auth.uid()))
with check (user_id = auth.uid() or public.is_admin(auth.uid()));

create policy "users manage own lesson progress"
on public.lesson_progress for all
using (user_id = auth.uid() or public.is_admin(auth.uid()))
with check (user_id = auth.uid() or public.is_admin(auth.uid()));

create policy "users manage own phrase progress"
on public.phrase_progress for all
using (user_id = auth.uid() or public.is_admin(auth.uid()))
with check (user_id = auth.uid() or public.is_admin(auth.uid()));

create policy "admins read and insert moderation events"
on public.moderation_events for all
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

create policy "public can join waitlist"
on public.waitlist_signups for insert
with check (true);

create policy "admins read waitlist"
on public.waitlist_signups for select
using (public.is_admin(auth.uid()));

insert into storage.buckets (id, name, public)
values
  ('avatars', 'avatars', true),
  ('phrase-audio', 'phrase-audio', true),
  ('learner-recordings', 'learner-recordings', false),
  ('lesson-assets', 'lesson-assets', true)
on conflict (id) do nothing;

create policy "public read public storage buckets"
on storage.objects for select
using (
  bucket_id in ('avatars', 'phrase-audio', 'lesson-assets')
  or owner = auth.uid()
  or public.is_admin(auth.uid())
);

create policy "users upload own avatars"
on storage.objects for insert
with check (
  bucket_id = 'avatars'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "teachers upload phrase audio"
on storage.objects for insert
with check (
  bucket_id = 'phrase-audio'
  and public.is_teacher(auth.uid())
);

create policy "learners upload own recordings"
on storage.objects for insert
with check (
  bucket_id = 'learner-recordings'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "teachers upload lesson assets"
on storage.objects for insert
with check (
  bucket_id = 'lesson-assets'
  and public.is_teacher(auth.uid())
);
