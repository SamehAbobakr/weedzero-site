# Testing Report

Date of testing: Dec 7, 2026. Environment: sandbox with **no internet access** (npm registry unreachable), Node 22, Chromium via Playwright.

## What was NOT possible (stated plainly)
- `npm install` and `npm run build` with the real Vite toolchain were **not run** (registry unreachable). The project builds have **not** been verified with Vite. `package-lock.json` is therefore not included; `npm install` will create it.
- The real `react-router-dom` could not be installed, so routing was verified only through a small stand-in shim (see below). Refresh/direct-link behaviour on Cloudflare Pages was **not tested** (it relies on Pages' default SPA fallback; do not add a `404.html`).
- SQL (`supabase/*.sql`) was **never executed** (no PostgreSQL available). RLS behaviour (visitors cannot INSERT/UPDATE/DELETE) is **untested** and must be verified in Supabase (see checklist).
- No connection to Supabase, R2 or Cloudflare was made. Nothing has been deployed.

## What was executed
1. **Static bundle check** (esbuild): all modules parse, every relative import resolves, route pages code-split into separate chunks. Result: passed, no warnings.
2. **Demo JSON validity**: all 12 files parse. Seed SQL is generated from the same JSON.
3. **Browser smoke test** (Chromium, Playwright) against a bundle of the app using a minimal router stand-in and local demo data:
   - Routes `/`, `/about`, `/how-it-works`, `/components`, `/team`, `/timeline`, `/gallery`, `/documentation`, `/challenges` and an unknown path rendered their page (`h1`, title) with `dir=rtl`: passed.
   - No JavaScript errors or console errors on any visited page: passed.
   - No horizontal overflow at 1280px (all pages) and 390px (home, team, gallery): passed.
   - No broken images on the visited pages: passed.
   - Language toggle: switches to `lang=en`, `dir=ltr`, navbar text translates; choice stored in LocalStorage and kept after reload: passed.
   - How It Works: selecting stage 3 shows its explanation: passed.
   - Components: card opens a dialog with specs and an audio control; Esc closes it: passed.
   - Gallery: category chips (only categories with items), filtering (12 → 3 items), lightbox opens, ArrowRight moves to next item (2 / 3): passed.
   - Documentation: PDF preview inserts an iframe; exactly one download link (only the document with `allow_download`): passed.
   - Mobile (390px): hamburger opens the menu with all 9 links: passed.
   - Visual review of screenshots (desktop home, mobile home): layout reads correctly in RTL; two defects found and fixed (hamburger visible on desktop; oversized hero image).
4. **Secret scan**: grep for `service_role`, `secret`, JWT-like strings: only a warning comment in `.env.example`. No keys in the project.

## Not tested / remaining
- Real Vite build and `npm run preview`; Lighthouse / performance measurements.
- Tablet and laptop widths other than 1280 / 390; real devices; Safari/Firefox.
- Actual PDF rendering inside the iframe, audio playback (only controls presence), video playback and video lightbox (no demo video exists).
- Empty-section hiding with a live database (logic exists: sections return nothing without rows) — verify after clearing demo data.
- Error state with an unreachable Supabase.
- Open Graph image: none is configured (no invented image). `hreflang` is intentionally omitted: language is a client-side choice, not a separate URL.

## Checklist to run after connecting Supabase
1. Site loads real rows; stop-and-retry works when the URL is wrong.
2. With the anon key, a write must fail, e.g. in browser console / curl: `POST /rest/v1/faqs` → expect 401/403 (RLS/permission denied).
3. A row with `is_visible=false` does not appear.
4. Run `npm run build` locally and confirm it succeeds, then deploy a Preview and open `/team` directly and refresh.
