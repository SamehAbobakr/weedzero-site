-- ===== migrations/001_schema.sql =====
-- WEEDZERO schema. Bilingual content uses *_ar / *_en columns (the site falls back to the other language if one is empty).
-- Run once in Supabase Dashboard > SQL Editor.

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- Single-row settings (id is always 1)
create table if not exists public.project_settings (
  id int primary key default 1 check (id = 1),
  project_name text not null default 'WEEDZERO',
  project_name_accent_from int not null default 4,   -- characters before this index are white, the rest blue
  tagline_ar text, tagline_en text,
  description_ar text, description_en text,
  university_ar text, university_en text,
  college_ar text, college_en text,
  department_ar text, department_en text,
  hero_image_url text, hero_video_url text,
  is_demo_data boolean not null default false,       -- true shows the "Demo Content" banner
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_overview (
  id bigint generated always as identity primary key,
  slug text not null unique,                         -- problem | why | solution | robot-idea | objectives | pesticides | ...
  title_ar text, title_en text,
  summary_ar text, summary_en text,
  body_ar text, body_en text,
  image_url text,
  is_concept_image boolean not null default false,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id bigint generated always as identity primary key,
  name_ar text, name_en text,
  department_ar text, department_en text,
  photo_url text,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.supervisors (
  id bigint generated always as identity primary key,
  name_ar text, name_en text,
  department_ar text, department_en text,
  degree_ar text, degree_en text,
  photo_url text,
  sort_order int not null default 0,
  is_visible boolean not null default true,       -- set to false (or delete the row) to hide the section
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.components (
  id bigint generated always as identity primary key,
  name_ar text, name_en text,
  model text,
  summary_ar text, summary_en text,
  description_ar text, description_en text,
  specs jsonb not null default '[]'::jsonb,          -- [{"label_ar":"..","label_en":"..","value":".."}]
  images jsonb not null default '[]'::jsonb,         -- ["components/camera-1.webp", ...]
  is_concept_image boolean not null default false,
  audio_url text,
  extra_ar text, extra_en text,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workflow_steps (
  id bigint generated always as identity primary key,
  step_number int not null default 1,
  title_ar text, title_en text,
  description_ar text, description_en text,
  image_url text,
  is_concept_image boolean not null default false,
  audio_url text,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.timeline_events (
  id bigint generated always as identity primary key,
  title_ar text, title_en text,
  description_ar text, description_en text,
  event_date date,                                   -- optional; never invent dates
  image_url text,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id bigint generated always as identity primary key,
  category text not null check (category in ('components','development','team','testing','videos')),
  media_type text not null default 'image' check (media_type in ('image','video')),
  url text not null,
  thumbnail_url text,                                -- poster for videos / smaller preview for images
  caption_ar text, caption_en text,
  is_concept_image boolean not null default false,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.documents (
  id bigint generated always as identity primary key,
  title_ar text, title_en text,
  description_ar text, description_en text,
  file_type text not null default 'pdf',             -- pdf | image | other
  file_url text not null,
  allow_download boolean not null default true,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.challenges (
  id bigint generated always as identity primary key,
  title_ar text, title_en text,
  problem_ar text, problem_en text,
  cause_ar text, cause_en text,
  solution_ar text, solution_en text,
  status text not null default 'proposed' check (status in ('implemented','in_progress','proposed')),
  image_url text, video_url text,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id bigint generated always as identity primary key,
  question_ar text, question_en text,
  answer_ar text, answer_en text,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.featured_media (
  id bigint generated always as identity primary key,
  title_ar text, title_en text,
  description_ar text, description_en text,
  media_type text not null default 'image' check (media_type in ('image','video')),
  media_url text not null,
  poster_url text,
  is_concept_image boolean not null default false,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- updated_at triggers
do $$
declare t text;
begin
  foreach t in array array['project_settings','project_overview','team_members','supervisors','components','workflow_steps','timeline_events','gallery_items','documents','challenges','faqs','featured_media']
  loop
    execute format('drop trigger if exists trg_%1$s_updated on public.%1$s', t);
    execute format('create trigger trg_%1$s_updated before update on public.%1$s for each row execute function public.set_updated_at()', t);
  end loop;
end $$;

-- ===== migrations/002_rls.sql =====
-- Public read-only access. Visitors (anon key) can SELECT visible rows; INSERT/UPDATE/DELETE are denied.
-- Content is edited from the Supabase Dashboard, which uses a privileged role and bypasses RLS.
do $$
declare t text;
begin
  foreach t in array array['project_settings','project_overview','team_members','supervisors','components','workflow_steps','timeline_events','gallery_items','documents','challenges','faqs','featured_media']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "public read" on public.%I', t);
    if t = 'project_settings' then
      execute format('create policy "public read" on public.%I for select to anon, authenticated using (true)', t);
    else
      execute format('create policy "public read" on public.%I for select to anon, authenticated using (is_visible)', t);
    end if;
    -- Defense in depth: also remove table privileges, then grant SELECT only.
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon, authenticated', t);
  end loop;
end $$;
-- No INSERT/UPDATE/DELETE policies exist, so those operations are rejected for visitors.

-- ===== seed.sql =====
-- Demo seed data (generated by scripts/generate-seed.mjs). Run ONCE on empty tables.
-- Everything here is placeholder content: Demo Content — Replace with Real Project Data.

insert into public.project_settings (id, project_name, project_name_accent_from, tagline_ar, tagline_en, description_ar, description_en, university_ar, university_en, college_ar, college_en, department_ar, department_en, hero_image_url, hero_video_url, is_demo_data) values
  (1, 'WEEDZERO', 4, 'روبوت زراعي ذكي لاكتشاف الحشائش ومعالجتها بالليزر', 'AI-Powered Laser Weeding Robot', 'مشروع تخرج هندسي لتطوير روبوت زراعي يكتشف الحشائش بين المحاصيل ويعالجها بالليزر، بهدف تقليل الاعتماد على المبيدات الكيميائية والعزيق التقليدي.', 'An engineering graduation project developing an agricultural robot that detects weeds between crops and treats them with a laser, aiming to reduce reliance on chemical pesticides and manual hoeing.', 'اسم الجامعة (يُستكمل)', 'University name (to be completed)', 'اسم الكلية (يُستكمل)', 'College name (to be completed)', 'اسم القسم (يُستكمل)', 'Department name (to be completed)', null, null, true)
on conflict (id) do update set project_name = excluded.project_name, project_name_accent_from = excluded.project_name_accent_from, tagline_ar = excluded.tagline_ar, tagline_en = excluded.tagline_en, description_ar = excluded.description_ar, description_en = excluded.description_en, university_ar = excluded.university_ar, university_en = excluded.university_en, college_ar = excluded.college_ar, college_en = excluded.college_en, department_ar = excluded.department_ar, department_en = excluded.department_en, hero_image_url = excluded.hero_image_url, hero_video_url = excluded.hero_video_url, is_demo_data = excluded.is_demo_data;

insert into public.project_overview (slug, title_ar, title_en, summary_ar, summary_en, body_ar, body_en, image_url, is_concept_image, sort_order) values
  ('problem', 'المشكلة الزراعية', 'The Agricultural Problem', 'الحشائش تنافس المحاصيل على الماء والضوء والغذاء، وغالبًا تُكافح بالمبيدات الكيميائية أو بالعزيق اليدوي المرهق.', 'Weeds compete with crops for water, light and nutrients, and are usually controlled with chemical herbicides or tiring manual hoeing.', 'الحشائش تنافس المحاصيل على الماء والضوء والغذاء، وغالبًا تُكافح بالمبيدات الكيميائية أو بالعزيق اليدوي المرهق. الاعتماد المفرط على المبيدات يثير مخاوف على التربة والبيئة وصحة الإنسان، أما العزيق التقليدي فيستهلك وقتًا وجهدًا كبيرين.', 'Weeds compete with crops for water, light and nutrients, and are usually controlled with chemical herbicides or tiring manual hoeing. Heavy reliance on herbicides raises concerns for soil, environment and human health, while traditional hoeing costs a great deal of time and labour.', '/images/concept/problem.svg', true, 1),
  ('why', 'لماذا اخترنا هذه الفكرة', 'Why We Chose This Idea', default, default, 'أردنا مشروعًا هندسيًا يجمع الرؤية الحاسوبية والذكاء الاصطناعي والميكاترونكس في مشكلة حقيقية في الزراعة. (نص تجريبي — يستبدله الفريق بدوافعه الحقيقية.)', 'We wanted an engineering project that combines computer vision, AI and mechatronics around a real agricultural problem. (Demo text — the team replaces it with its real motivation.)', default, default, 2),
  ('solution', 'الحل المقترح', 'The Proposed Solution', 'روبوت يلتقط صور النباتات، يميز الحشائش عن المحصول بالذكاء الاصطناعي، ثم يوجّه شعاع ليزر إلى النقطة النامية للحشيشة.', 'A robot that images the plants, tells weeds from crop with AI, then aims a laser beam at the weed''s growing point.', 'روبوت يلتقط صور النباتات، يميز الحشائش عن المحصول بالذكاء الاصطناعي، ثم يوجّه شعاع ليزر إلى النقطة النامية للحشيشة داخل منظومة أمان مناسبة. هذا وصف للفكرة المقترحة وليس نتيجة اختبار.', 'A robot that images the plants, tells weeds from crop with AI, then aims a laser beam at the weed''s growing point inside a suitable safety enclosure. This describes the proposed concept, not a test result.', default, default, 3),
  ('robot-idea', 'فكرة الروبوت', 'The Robot Idea', 'كاميرا وحاسوب ذكاء اصطناعي طرفي وماسح ليزر ثنائي المحور (Galvo) يعملون معًا لاكتشاف الحشائش واستهدافها بدقة.', 'A camera, an edge-AI computer and a 2D galvo laser scanner working together to detect and target weeds precisely.', 'كاميرا وحاسوب ذكاء اصطناعي طرفي وماسح ليزر ثنائي المحور (Galvo) يعملون معًا لاكتشاف الحشائش واستهدافها.', 'A camera, an edge-AI computer and a 2D galvo laser scanner working together to detect and target weeds.', '/images/concept/hero.svg', true, 4),
  ('objectives', 'أهداف المشروع', 'Project Objectives', default, default, 'تطوير نظام اكتشاف حشائش بالرؤية الحاسوبية، ومعايرة هندسية تربط الصورة بموقع الهدف، وتوجيه الليزر بأمان، ثم تقييم النظام ميدانيًا. (صياغة تجريبية قابلة للتعديل.)', 'Develop a vision-based weed detection system, a geometric calibration linking the image to the target position, safe laser aiming, and a field evaluation. (Demo wording, editable.)', default, default, 5),
  ('pesticides', 'أهمية تقليل المبيدات الكيميائية', 'Why Reduce Chemical Pesticides', default, default, 'تقليل استخدام المبيدات يخفف الضغط على التربة والمياه والبيئة المحيطة، ويفتح بابًا لأساليب مكافحة أكثر استهدافًا. (نص تجريبي عام.)', 'Using fewer pesticides eases pressure on soil, water and the surrounding environment, and opens the door to more targeted control methods. (Generic demo text.)', default, default, 6);

insert into public.team_members (name_ar, name_en, department_ar, department_en, photo_url, sort_order) values
  ('عضو الفريق 01', 'Team Member 01', 'القسم (تجريبي)', 'Department (demo)', null, 1),
  ('عضو الفريق 02', 'Team Member 02', 'القسم (تجريبي)', 'Department (demo)', null, 2),
  ('عضو الفريق 03', 'Team Member 03', 'القسم (تجريبي)', 'Department (demo)', null, 3),
  ('عضو الفريق 04', 'Team Member 04', 'القسم (تجريبي)', 'Department (demo)', null, 4),
  ('عضو الفريق 05', 'Team Member 05', 'القسم (تجريبي)', 'Department (demo)', null, 5),
  ('عضو الفريق 06', 'Team Member 06', 'القسم (تجريبي)', 'Department (demo)', null, 6),
  ('عضو الفريق 07', 'Team Member 07', 'القسم (تجريبي)', 'Department (demo)', null, 7),
  ('عضو الفريق 08', 'Team Member 08', 'القسم (تجريبي)', 'Department (demo)', null, 8),
  ('عضو الفريق 09', 'Team Member 09', 'القسم (تجريبي)', 'Department (demo)', null, 9),
  ('عضو الفريق 10', 'Team Member 10', 'القسم (تجريبي)', 'Department (demo)', null, 10),
  ('عضو الفريق 11', 'Team Member 11', 'القسم (تجريبي)', 'Department (demo)', null, 11),
  ('عضو الفريق 12', 'Team Member 12', 'القسم (تجريبي)', 'Department (demo)', null, 12),
  ('عضو الفريق 13', 'Team Member 13', 'القسم (تجريبي)', 'Department (demo)', null, 13),
  ('عضو الفريق 14', 'Team Member 14', 'القسم (تجريبي)', 'Department (demo)', null, 14),
  ('عضو الفريق 15', 'Team Member 15', 'القسم (تجريبي)', 'Department (demo)', null, 15),
  ('عضو الفريق 16', 'Team Member 16', 'القسم (تجريبي)', 'Department (demo)', null, 16),
  ('عضو الفريق 17', 'Team Member 17', 'القسم (تجريبي)', 'Department (demo)', null, 17),
  ('عضو الفريق 18', 'Team Member 18', 'القسم (تجريبي)', 'Department (demo)', null, 18),
  ('عضو الفريق 19', 'Team Member 19', 'القسم (تجريبي)', 'Department (demo)', null, 19),
  ('عضو الفريق 20', 'Team Member 20', 'القسم (تجريبي)', 'Department (demo)', null, 20),
  ('عضو الفريق 21', 'Team Member 21', 'القسم (تجريبي)', 'Department (demo)', null, 21),
  ('عضو الفريق 22', 'Team Member 22', 'القسم (تجريبي)', 'Department (demo)', null, 22),
  ('عضو الفريق 23', 'Team Member 23', 'القسم (تجريبي)', 'Department (demo)', null, 23),
  ('عضو الفريق 24', 'Team Member 24', 'القسم (تجريبي)', 'Department (demo)', null, 24);

insert into public.supervisors (name_ar, name_en, department_ar, department_en, degree_ar, degree_en, photo_url, sort_order) values
  ('المشرف (بيانات تجريبية)', 'Supervisor (demo data)', 'القسم (تجريبي)', 'Department (demo)', 'الدرجة العلمية (تجريبي)', 'Academic degree (demo)', null, 1);

insert into public.components (name_ar, name_en, model, description_ar, description_en, specs, images, is_concept_image, audio_url, extra_ar, extra_en, sort_order) values
  ('كاميرا الغالق العالمي', 'Global Shutter Camera', null, 'تلتقط صورًا واضحة للنباتات المتحركة دون تشوه الحركة الناتج عن الغالق المتدحرج.', 'Captures clear images of moving plants without the motion skew of a rolling shutter.', '[{"label_ar":"نوع الغالق","label_en":"Shutter type","value":"Global shutter"},{"label_ar":"الموديل","label_en":"Model","value":"— (يُستكمل / to be completed)"}]'::jsonb, '["/images/concept/component-global-shutter-camera.svg"]'::jsonb, true, '/audio/demo-tone.wav', 'محتوى تجريبي — يستبدله الفريق بمعلومات المكون الحقيقي.', 'Demo content — the team replaces this with the real component information.', 1),
  ('حاسوب الذكاء الاصطناعي الطرفي', 'Edge AI Computer', null, 'ينفذ نموذج الاكتشاف على الروبوت نفسه دون الاعتماد على الإنترنت.', 'Runs the detection model on the robot itself, without relying on the internet.', '[{"label_ar":"الدور","label_en":"Role","value":"Edge inference"},{"label_ar":"الموديل","label_en":"Model","value":"— (يُستكمل / to be completed)"}]'::jsonb, '["/images/concept/component-edge-ai-computer.svg"]'::jsonb, true, null, 'محتوى تجريبي — يستبدله الفريق بمعلومات المكون الحقيقي.', 'Demo content — the team replaces this with the real component information.', 2),
  ('ماسح Galvo ثنائي المحور', '2D Galvo Scanner', null, 'مرآتان متحركتان بسرعة توجّهان الشعاع إلى النقطة المستهدفة.', 'Two fast-moving mirrors steer the beam to the target point.', '[{"label_ar":"المحاور","label_en":"Axes","value":"2 (X / Y)"},{"label_ar":"الموديل","label_en":"Model","value":"— (يُستكمل / to be completed)"}]'::jsonb, '["/images/concept/component-galvo-scanner.svg"]'::jsonb, true, null, 'محتوى تجريبي — يستبدله الفريق بمعلومات المكون الحقيقي.', 'Demo content — the team replaces this with the real component information.', 3),
  ('ليزر ديود أزرق 450 نانومتر', 'Blue Diode Laser — 450 nm', null, 'مصدر الطاقة الذي يعالج النقطة النامية للحشيشة المستهدفة.', 'The energy source that treats the growing point of the targeted weed.', '[{"label_ar":"الطول الموجي","label_en":"Wavelength","value":"450 nm"},{"label_ar":"الموديل","label_en":"Model","value":"— (يُستكمل / to be completed)"}]'::jsonb, '["/images/concept/component-blue-laser.svg"]'::jsonb, true, null, 'محتوى تجريبي — يستبدله الفريق بمعلومات المكون الحقيقي.', 'Demo content — the team replaces this with the real component information.', 4),
  ('غلاف الأمان والقفل البيني', 'Laser Safety Enclosure and Interlocks', null, 'يحصر الشعاع داخل حيز مغلق ويقطع التشغيل عند فتح الغلاف.', 'Contains the beam inside a closed volume and cuts operation when the enclosure is opened.', '[{"label_ar":"الوظيفة","label_en":"Function","value":"Interlock"},{"label_ar":"الموديل","label_en":"Model","value":"— (يُستكمل / to be completed)"}]'::jsonb, '["/images/concept/component-safety-enclosure.svg"]'::jsonb, true, null, 'محتوى تجريبي — يستبدله الفريق بمعلومات المكون الحقيقي.', 'Demo content — the team replaces this with the real component information.', 5),
  ('نظام الطاقة بالبطارية', 'Battery Power System', null, 'يغذي الحاسوب والكاميرا والماسح والليزر أثناء العمل في الحقل.', 'Powers the computer, camera, scanner and laser during field operation.', '[{"label_ar":"المصدر","label_en":"Source","value":"Battery"},{"label_ar":"الموديل","label_en":"Model","value":"— (يُستكمل / to be completed)"}]'::jsonb, '["/images/concept/component-battery-system.svg"]'::jsonb, true, null, 'محتوى تجريبي — يستبدله الفريق بمعلومات المكون الحقيقي.', 'Demo content — the team replaces this with the real component information.', 6),
  ('إدارة الحرارة', 'Thermal Management', null, 'يحافظ على حرارة الليزر والإلكترونيات ضمن الحدود الآمنة للتشغيل.', 'Keeps the laser and electronics within safe operating temperatures.', '[{"label_ar":"الهدف","label_en":"Goal","value":"Heat dissipation"},{"label_ar":"الموديل","label_en":"Model","value":"— (يُستكمل / to be completed)"}]'::jsonb, '["/images/concept/component-thermal-management.svg"]'::jsonb, true, null, 'محتوى تجريبي — يستبدله الفريق بمعلومات المكون الحقيقي.', 'Demo content — the team replaces this with the real component information.', 7);

insert into public.workflow_steps (step_number, title_ar, title_en, description_ar, description_en, image_url, is_concept_image, audio_url, sort_order) values
  (1, 'الاكتشاف', 'Detection', 'الكاميرا ذات الغالق العالمي (Global Shutter) تلتقط صور النباتات أثناء حركة الروبوت.', 'A global-shutter camera captures images of the plants while the robot moves.', '/images/concept/step-1.svg', true, '/audio/demo-tone.wav', 1),
  (2, 'التصنيف بالذكاء الاصطناعي', 'AI Classification', 'نموذج ذكاء اصطناعي (مثل YOLO) يميز الحشائش عن المحصول داخل الصورة.', 'An AI model (such as YOLO) tells weeds apart from the crop in the image.', '/images/concept/step-2.svg', true, null, 2),
  (3, 'تحديد الهدف', 'Target Localization', 'تحديد موقع الهدف والنقطة النامية (Apical Meristem)، وتحويل إحداثيات الصورة إلى مواقع فعلية باستخدام المعايرة الهندسية (Homography).', 'The target and its apical meristem are located, and image coordinates are converted to real-world positions using geometric calibration (homography).', '/images/concept/step-3.svg', true, null, 3),
  (4, 'المعالجة بالليزر', 'Laser Treatment', 'يوجَّه الليزر إلى الهدف عبر ماسح Galvo داخل منظومة أمان مناسبة. هذا الشرح للفكرة، وليس عرضًا حيًا لإطلاق الليزر.', 'The laser is aimed at the target through a galvo scanner inside a suitable safety enclosure. This explains the concept; it is not a live demonstration of laser firing.', '/images/concept/step-4.svg', true, null, 4);

insert into public.timeline_events (title_ar, title_en, description_ar, description_en, event_date, image_url, sort_order) values
  ('اختيار الفكرة', 'Choosing the Idea', 'وصف تجريبي للمرحلة — يُستبدل بالتفاصيل الحقيقية والتاريخ عند توفره.', 'Demo description of this stage — replace with real details and a date when available.', null, null, 1),
  ('التخطيط والتصميم', 'Planning and Design', 'وصف تجريبي للمرحلة — يُستبدل بالتفاصيل الحقيقية والتاريخ عند توفره.', 'Demo description of this stage — replace with real details and a date when available.', null, null, 2),
  ('توفير المكونات', 'Sourcing Components', 'وصف تجريبي للمرحلة — يُستبدل بالتفاصيل الحقيقية والتاريخ عند توفره.', 'Demo description of this stage — replace with real details and a date when available.', null, null, 3),
  ('التجميع', 'Assembly', 'وصف تجريبي للمرحلة — يُستبدل بالتفاصيل الحقيقية والتاريخ عند توفره.', 'Demo description of this stage — replace with real details and a date when available.', null, null, 4),
  ('البرمجة والتكامل', 'Programming and Integration', 'وصف تجريبي للمرحلة — يُستبدل بالتفاصيل الحقيقية والتاريخ عند توفره.', 'Demo description of this stage — replace with real details and a date when available.', null, null, 5),
  ('الاختبارات', 'Testing', 'وصف تجريبي للمرحلة — يُستبدل بالتفاصيل الحقيقية والتاريخ عند توفره.', 'Demo description of this stage — replace with real details and a date when available.', null, null, 6);

insert into public.gallery_items (category, media_type, url, thumbnail_url, caption_ar, caption_en, is_concept_image, sort_order) values
  ('components', 'image', '/images/concept/gallery-01.svg', null, 'المكونات — صورة تجريبية 1', 'Components — demo image 1', true, 1),
  ('components', 'image', '/images/concept/gallery-02.svg', null, 'المكونات — صورة تجريبية 2', 'Components — demo image 2', true, 2),
  ('components', 'image', '/images/concept/gallery-03.svg', null, 'المكونات — صورة تجريبية 3', 'Components — demo image 3', true, 3),
  ('development', 'image', '/images/concept/gallery-04.svg', null, 'التطوير والتجميع — صورة تجريبية 1', 'Development & Assembly — demo image 1', true, 4),
  ('development', 'image', '/images/concept/gallery-05.svg', null, 'التطوير والتجميع — صورة تجريبية 2', 'Development & Assembly — demo image 2', true, 5),
  ('development', 'image', '/images/concept/gallery-06.svg', null, 'التطوير والتجميع — صورة تجريبية 3', 'Development & Assembly — demo image 3', true, 6),
  ('team', 'image', '/images/concept/gallery-07.svg', null, 'الفريق وكواليس العمل — صورة تجريبية 1', 'Team & Behind the Scenes — demo image 1', true, 7),
  ('team', 'image', '/images/concept/gallery-08.svg', null, 'الفريق وكواليس العمل — صورة تجريبية 2', 'Team & Behind the Scenes — demo image 2', true, 8),
  ('team', 'image', '/images/concept/gallery-09.svg', null, 'الفريق وكواليس العمل — صورة تجريبية 3', 'Team & Behind the Scenes — demo image 3', true, 9),
  ('testing', 'image', '/images/concept/gallery-10.svg', null, 'الاختبارات والتجارب — صورة تجريبية 1', 'Testing & Experiments — demo image 1', true, 10),
  ('testing', 'image', '/images/concept/gallery-11.svg', null, 'الاختبارات والتجارب — صورة تجريبية 2', 'Testing & Experiments — demo image 2', true, 11),
  ('testing', 'image', '/images/concept/gallery-12.svg', null, 'الاختبارات والتجارب — صورة تجريبية 3', 'Testing & Experiments — demo image 3', true, 12);

insert into public.documents (title_ar, title_en, description_ar, description_en, file_type, file_url, allow_download, sort_order) values
  ('وصف المشروع (نموذج)', 'Project Description (sample)', 'ملف PDF تجريبي لاختبار المعاينة والتحميل.', 'Sample PDF to test preview and download.', 'pdf', '/documents/demo-document.pdf', true, 1),
  ('رسم هندسي (نموذج)', 'Engineering Drawing (sample)', 'صورة تجريبية لاختبار معاينة الصور.', 'Sample image to test image preview.', 'image', '/images/concept/component-galvo-scanner.svg', false, 2),
  ('عرض تقديمي (نموذج)', 'Presentation (sample)', 'ملف PDF تجريبي بدون خيار التحميل.', 'Sample PDF without a download option.', 'pdf', '/documents/demo-document.pdf', false, 3);

insert into public.challenges (title_ar, title_en, problem_ar, problem_en, cause_ar, cause_en, solution_ar, solution_en, status, image_url, video_url, sort_order) values
  ('محاذاة إحداثيات الكاميرا مع الماسح', 'Aligning Camera Coordinates with the Scanner', 'تحتاج نقطة في الصورة إلى ترجمة دقيقة إلى موضع فعلي يوجه إليه الماسح.', 'A point in the image must be translated precisely into a real position for the scanner.', 'اختلاف زاوية وموضع الكاميرا عن الماسح.', 'The camera and scanner differ in angle and position.', 'معايرة هندسية باستخدام Homography.', 'Geometric calibration using homography.', 'proposed', null, null, 1),
  ('حركة الروبوت أثناء الاستهداف', 'Robot Motion While Targeting', 'الروبوت يتحرك بينما يُوجَّه الشعاع، فيتغير موضع الهدف.', 'The robot keeps moving while the beam is aimed, so the target position shifts.', null, null, 'تعويض الحركة (Motion Compensation) في النظام.', 'Motion compensation in the system.', 'in_progress', null, null, 2),
  ('السلامة من الليزر', 'Laser Safety', 'شعاع الليزر الأزرق خطر على العين والجلد إن خرج عن السيطرة.', 'A blue laser beam is hazardous to eyes and skin if it escapes control.', null, null, 'غلاف أمان وقفل بيني يقطع التشغيل عند فتحه.', 'A safety enclosure with interlocks that cut operation when opened.', 'proposed', null, null, 3),
  ('تمييز الحشائش عن المحصول', 'Telling Weeds from Crop', 'التشابه بين بعض الحشائش والمحصول في الشكل واللون.', 'Some weeds look similar to the crop in shape and colour.', null, null, 'تدريب نموذج YOLO على صور حقلية.', 'Training a YOLO model on field images.', 'in_progress', null, null, 4),
  ('الحرارة والطاقة', 'Heat and Power', 'الليزر والإلكترونيات يولدان حرارة ويحتاجان طاقة مستقرة.', 'The laser and electronics generate heat and need stable power.', null, null, 'نظام بطارية وإدارة حرارية.', 'A battery system with thermal management.', 'proposed', null, null, 5);

insert into public.faqs (question_ar, question_en, answer_ar, answer_en, sort_order) values
  ('ما هو WEEDZERO؟', 'What is WEEDZERO?', 'اسم مبدئي لمشروع تخرج: روبوت زراعي ذكي يكتشف الحشائش ويعالجها بالليزر.', 'A working name for a graduation project: an AI agricultural robot that detects weeds and treats them with a laser.', 1),
  ('هل النتائج المعروضة حقيقية؟', 'Are the shown results real?', 'هذه بيانات تجريبية فقط ولا تمثل نتائج اختبارات حقيقية.', 'This is demo data only and does not represent real test results.', 2),
  ('كيف يُحدَّث المحتوى؟', 'How is content updated?', 'من لوحة Supabase دون إعادة نشر الموقع.', 'From the Supabase dashboard, without redeploying the site.', 3);

insert into public.featured_media (title_ar, title_en, description_ar, description_en, media_type, media_url, poster_url, is_concept_image, sort_order) values
  ('وسائط مميزة (تجريبية)', 'Featured media (demo)', 'رسم تصوري يمثل المبدأ العام، وليس صورة الروبوت الحقيقي.', 'A concept drawing of the general principle, not a photo of the real robot.', 'image', '/images/concept/hero.svg', null, true, 1);

