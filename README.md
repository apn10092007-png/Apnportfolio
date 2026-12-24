# Aathipriyan R. — Developer Portfolio

Personal full-stack developer portfolio inspired by the dark-mode-first visual design of `nishchitha.com`, powered by **React + Vite + TypeScript + Tailwind CSS + Framer Motion** with a **Supabase** backend (PostgreSQL, Authentication, Storage, and Row Level Security) and a private `/admin` dashboard.

## Routes
- `/` — Public portfolio (Hero, Tech & AI Marquee, Featured Projects, Latest Work, Scroll-Stacking Services, About & Factual Metrics, Experience & Education Timeline, Animated Skill Pills, Contact Form, Full-Width Footer)
- `/work` — Filterable & searchable showcase of all published projects
- `/admin` — Private Supabase-authenticated content management dashboard

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
   *(On Windows PowerShell where `npm.ps1` is blocked, use `npm.cmd install`.)*

2. Optional (required for live Supabase backend & `/admin` login):
   Copy `.env.example` to `.env.local` and follow **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** to run the SQL migrations and create your authorized admin account.

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Security Notes
- Frontend only uses `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (never expose the `service_role` key).
- Public reads are restricted by RLS to `published = true` content.
- Writes and media uploads/deletions are strictly restricted to users present in `public.admin_users`.
- No public admin registration is exposed.
