# WEEDZERO — Graduation Project Showcase

موقع عرض وتوثيق مشروع تخرج هندسي: **AI-Powered Laser Weeding Robot** (الاسم مبدئي).
Public, read-only, bilingual (Arabic default / English) showcase built with React + Vite, Supabase (content) and Cloudflare R2 (media), deployed on Cloudflare Pages.

> الموقع يعمل فورًا على بيانات تجريبية محلية (Demo Content) إلى أن تربطه بـ Supabase.
> لا توجد نتائج تجارب أو أرقام أداء حقيقية في هذا المشروع؛ كل شيء Demo/Concept.

## Quick start
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # output: dist/
npm run preview
```
Requires Node.js 18+ (20 LTS recommended). Without a `.env` the site shows local demo data and a notice.

## Connect real services
1. Copy `.env.example` to `.env` and fill the **public** values only (Supabase URL + anon/publishable key, R2 public base URL, optional site URL).
2. Run `supabase/run_all_in_sql_editor.sql` in the Supabase SQL Editor (schema + RLS + demo seed).
3. Follow `DEPLOYMENT_GUIDE_AR.md` (Arabic, step by step).

## Structure
```
src/components  reusable UI (Modal, Lightbox, AudioPlayer, ...)
src/layouts     MainLayout (navbar, footer, demo banner)
src/pages       one file per route
src/sections    home-page sections that hide themselves when empty
src/services    Supabase (PostgREST) + local demo fallback + media URL helper
src/hooks       useTable, useReveal
src/i18n        UI strings (ar/en) + LanguageContext
src/lib         site settings context, localize helper
src/styles      tokens.css (design system) + base/layout/components/pages
src/data        routes.js and demo/*.json (single source for demo + seed.sql)
supabase/       migrations, seed.sql, clear_demo.sql, run_all_in_sql_editor.sql
public/         favicon, concept SVGs, demo PDF/audio
docs/           CONTENT_GUIDE.md, INFO_NEEDED.md
scripts/        generate-demo-assets.mjs, generate-seed.mjs
```

## Renaming the project
Edit the single row in `project_settings` (`project_name`, `project_name_accent_from`). No code change or redeploy needed. (Static fallbacks in `index.html` can be edited once for link previews.)

## Security
Only `VITE_*` public values are used. Never put the Supabase `service_role` key or R2 keys in the repo or in Cloudflare Pages variables. RLS allows SELECT of visible rows only; writes are denied to visitors.

## More
`docs/CONTENT_GUIDE.md` — how to add/edit every kind of content. `docs/INFO_NEEDED.md` — real data the team must supply. `TESTING_REPORT.md` — what was and was not tested.
