insert into auth.users (
  id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at
)
values
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'admin@lisanhalab.test', crypt('Passw0rd!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{}', now(), now()),
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'mariam@lisanhalab.test', crypt('Passw0rd!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{}', now(), now()),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'fadi@lisanhalab.test', crypt('Passw0rd!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{}', now(), now()),
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'rana@lisanhalab.test', crypt('Passw0rd!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{}', now(), now()),
  ('00000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'samer@lisanhalab.test', crypt('Passw0rd!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{}', now(), now()),
  ('00000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'lina@lisanhalab.test', crypt('Passw0rd!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{}', now(), now())
on conflict (id) do nothing;

insert into auth.identities (id, user_id, identity_data, provider, provider_id, created_at, updated_at)
values
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', '{"sub":"admin@lisanhalab.test","email":"admin@lisanhalab.test"}', 'email', 'admin@lisanhalab.test', now(), now()),
  ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', '{"sub":"mariam@lisanhalab.test","email":"mariam@lisanhalab.test"}', 'email', 'mariam@lisanhalab.test', now(), now()),
  ('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000003', '{"sub":"fadi@lisanhalab.test","email":"fadi@lisanhalab.test"}', 'email', 'fadi@lisanhalab.test', now(), now()),
  ('10000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000004', '{"sub":"rana@lisanhalab.test","email":"rana@lisanhalab.test"}', 'email', 'rana@lisanhalab.test', now(), now()),
  ('10000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000005', '{"sub":"samer@lisanhalab.test","email":"samer@lisanhalab.test"}', 'email', 'samer@lisanhalab.test', now(), now()),
  ('10000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000006', '{"sub":"lina@lisanhalab.test","email":"lina@lisanhalab.test"}', 'email', 'lina@lisanhalab.test', now(), now())
on conflict (id) do nothing;

insert into public.profiles (id, username, display_name, role, bio, city_of_residence, family_origin, is_from_aleppo, contributor_verification_status)
values
  ('00000000-0000-0000-0000-000000000001', 'admin-halab', 'Admin Sample', 'admin', 'Moderator seed account.', 'Berlin', 'Aleppo', true, 'verified'),
  ('00000000-0000-0000-0000-000000000002', 'mariam-teaches', 'Mariam Teacher', 'teacher', 'Seed teacher account.', 'Montreal', 'Aleppo', false, 'verified'),
  ('00000000-0000-0000-0000-000000000003', 'fadi-contributes', 'Fadi Contributor', 'teacher', 'Seed contributor account.', 'Amsterdam', 'Aleppo', false, 'pending'),
  ('00000000-0000-0000-0000-000000000004', 'rana-learns', 'Rana Learner', 'learner', 'Seed learner account.', 'Detroit', 'Aleppo', false, 'unverified'),
  ('00000000-0000-0000-0000-000000000005', 'samer-learns', 'Samer Learner', 'learner', 'Seed learner account.', 'Paris', 'Aleppo', false, 'unverified'),
  ('00000000-0000-0000-0000-000000000006', 'lina-learns', 'Lina Learner', 'learner', 'Seed learner account.', 'Chicago', 'Aleppo', false, 'unverified')
on conflict (id) do nothing;

insert into public.phrase_categories (id, name, slug)
values
  ('20000000-0000-0000-0000-000000000001', 'Greetings', 'greetings'),
  ('20000000-0000-0000-0000-000000000002', 'Family', 'family'),
  ('20000000-0000-0000-0000-000000000003', 'Market', 'market'),
  ('20000000-0000-0000-0000-000000000004', 'Elders', 'elders'),
  ('20000000-0000-0000-0000-000000000005', 'Idioms', 'idioms')
on conflict (id) do nothing;

insert into public.phrases (id, arabic_text, transliteration, english_translation, usage_note, register, source_type, status, canonical_phrase_id, created_by, approved_by)
values
  ('30000000-0000-0000-0000-000000000001', 'أهلين فيكن', 'ahleen feekon', 'Welcome, all of you', 'Placeholder greeting phrase.', 'greeting', 'admin_seeded', 'approved', null, '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000002', 'شلونك اليوم', 'shlonak el-yom', 'How are you today?', 'Placeholder everyday greeting.', 'casual', 'teacher_curated', 'approved', null, '00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000003', 'يعطيك العافية', 'yaateek el-afyeh', 'May it give you wellness', 'Placeholder polite expression.', 'elder speech', 'teacher_curated', 'approved', null, '00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000004', 'هات الخبز لو سمحت', 'hat el-khobez law samaht', 'Pass the bread, please', 'Placeholder family table phrase.', 'family', 'community_contributed', 'pending_review', null, '00000000-0000-0000-0000-000000000003', null),
  ('30000000-0000-0000-0000-000000000005', 'بدي هي القطعة', 'baddi hay el-otaa', 'I want this item', 'Placeholder market phrase.', 'marketplace', 'teacher_curated', 'approved', null, '00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000006', 'على مهلك', 'ala mahlak', 'Take it easy', 'Placeholder gentle advice phrase.', 'casual', 'admin_seeded', 'approved', null, '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000007', 'خلصنا', 'khallasna', 'We are done', 'Placeholder short household phrase.', 'family', 'community_contributed', 'approved', null, '00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000008', 'شو الأخبار', 'shu el-akhbar', 'What is the news?', 'Placeholder social check-in.', 'casual', 'teacher_curated', 'approved', null, '00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000009', 'هاد من زمان', 'had mn zamaan', 'This is from long ago', 'Placeholder elder-style remark.', 'elders', 'teacher_curated', 'rejected', null, '00000000-0000-0000-0000-000000000003', null),
  ('30000000-0000-0000-0000-000000000010', 'مو مشكلة', 'mo mushkleh', 'No problem', 'Placeholder reassurance phrase.', 'casual', 'admin_seeded', 'approved', null, '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001')
on conflict (id) do nothing;

insert into public.phrase_category_links (phrase_id, category_id)
values
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000004'),
  ('30000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000002'),
  ('30000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000003'),
  ('30000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000004'),
  ('30000000-0000-0000-0000-000000000007', '20000000-0000-0000-0000-000000000002'),
  ('30000000-0000-0000-0000-000000000008', '20000000-0000-0000-0000-000000000001'),
  ('30000000-0000-0000-0000-000000000009', '20000000-0000-0000-0000-000000000004'),
  ('30000000-0000-0000-0000-000000000010', '20000000-0000-0000-0000-000000000005')
on conflict do nothing;

insert into public.lessons (id, slug, title, description, difficulty, status, created_by, approved_by, published_at)
values
  ('40000000-0000-0000-0000-000000000001', 'first-hellos', 'First Hellos From Aleppo', 'Seed lesson for greetings and openers.', 'beginner', 'approved', '00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', now()),
  ('40000000-0000-0000-0000-000000000002', 'family-table-talk', 'Family Table Talk', 'Seed lesson for requests around the table.', 'beginner', 'pending_review', '00000000-0000-0000-0000-000000000003', null, null),
  ('40000000-0000-0000-0000-000000000003', 'market-small-talk', 'Market Small Talk', 'Seed lesson for shopping interactions.', 'beginner', 'approved', '00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', now())
on conflict (id) do nothing;

insert into public.lesson_phrases (lesson_id, phrase_id, sort_order)
values
  ('40000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 0),
  ('40000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002', 1),
  ('40000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000003', 2),
  ('40000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000004', 0),
  ('40000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000005', 0),
  ('40000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000010', 1)
on conflict do nothing;

insert into public.audio_recordings (id, phrase_id, owner_user_id, recording_type, storage_bucket, storage_path, mime_type, duration_ms, file_size_bytes, transcript_draft, status, reviewed_at, reviewed_by)
values
  ('50000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'canonical_native', 'phrase-audio', 'samples/ahleen-feekon.mp3', 'audio/mpeg', 2200, 124000, null, 'approved', now(), '00000000-0000-0000-0000-000000000001'),
  ('50000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000003', 'native_variant', 'phrase-audio', 'pending/hat-el-khobez.webm', 'audio/webm', 2600, 183000, 'Draft placeholder transcript.', 'pending_review', null, null),
  ('50000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004', 'learner_attempt', 'learner-recordings', '00000000-0000-0000-0000-000000000004/attempt-1.webm', 'audio/webm', 3100, 210000, null, 'approved', now(), '00000000-0000-0000-0000-000000000001')
on conflict (id) do nothing;

insert into public.contributions (id, contributor_user_id, contribution_type, target_entity_type, target_entity_id, status, reviewer_notes)
values
  ('60000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', 'new_phrase', 'phrase', '30000000-0000-0000-0000-000000000004', 'pending_review', null),
  ('60000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000003', 'lesson_create', 'lesson', '40000000-0000-0000-0000-000000000002', 'pending_review', null),
  ('60000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000003', 'audio_upload', 'audio_recording', '50000000-0000-0000-0000-000000000002', 'changes_requested', 'Please trim room noise and re-upload.')
on conflict (id) do nothing;

insert into public.lesson_progress (id, user_id, lesson_id, status, progress_percent, last_interacted_at)
values
  ('70000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004', '40000000-0000-0000-0000-000000000001', 'completed', 100, now()),
  ('70000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000005', '40000000-0000-0000-0000-000000000003', 'in_progress', 45, now())
on conflict (id) do nothing;

insert into public.phrase_progress (id, user_id, phrase_id, is_saved, practice_count, last_practiced_at, ease_score, next_review_at)
values
  ('80000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004', '30000000-0000-0000-0000-000000000001', true, 3, now(), 2.5, now() + interval '1 day'),
  ('80000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000004', '30000000-0000-0000-0000-000000000002', true, 1, now(), 2.0, now() + interval '2 day'),
  ('80000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000005', '30000000-0000-0000-0000-000000000005', true, 2, now(), 2.2, now() + interval '1 day')
on conflict (id) do nothing;

insert into public.moderation_events (id, reviewer_user_id, entity_type, entity_id, action, notes)
values
  ('90000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'phrase', '30000000-0000-0000-0000-000000000001', 'approved', 'Seed approval'),
  ('90000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'audio_recording', '50000000-0000-0000-0000-000000000002', 'changes_requested', 'Please trim room noise.')
on conflict (id) do nothing;
