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
