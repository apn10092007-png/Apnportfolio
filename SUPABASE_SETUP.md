# Supabase Setup Guide

Follow these steps to connect your portfolio website and `/admin` dashboard to your own Supabase backend.

## 1. Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Once ready, open **Project Settings → API** and copy:
   - **Project URL** (`https://<project-ref>.supabase.co`)
   - **anon / publishable key** (never use the `service_role` key in the frontend!)

## 2. Configure Local Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-or-publishable-key
```

Restart the Vite dev server (`npm.cmd run dev`) after creating `.env.local`.

## 3. Run Database & Storage Migrations
In the Supabase Dashboard, open **SQL Editor** and run these two files in order:
1. `supabase/migrations/001_initial_schema.sql`
   - Creates tables: `admin_users`, `profile`, `projects`, `skills`, `services`, `education`, `experience`, `site_settings`.
   - Enables **Row Level Security (RLS)** on every table.
   - Public visitors can only read published content.
   - Only UUIDs listed in `public.admin_users` can insert, update, delete, or upload/delete media.
   - Creates the `portfolio-media` storage bucket (5 MB limit, image MIME types only) with admin-only write policies.
2. `supabase/migrations/002_seed_data.sql`
   - Seeds your initial profile, 4 projects, 19 skills/AI tools, 5 services, B.Tech IT education, client project experience, and site settings.

## 4. Create Your Private Admin Account (No Public Registration)
1. Open **Authentication → Providers → Email** and **disable "Enable new user signups"** (so nobody else can register accounts).
2. Open **Authentication → Users → Add user → Create new user** and create your admin login with your email and a strong password.
3. Copy the newly created user's **UUID**.
4. Run this SQL in **SQL Editor** (replace the placeholders):

```sql
insert into public.admin_users (user_id, email)
values ('PASTE-YOUR-AUTH-USER-UUID-HERE', 'aathipriyan2007@gmail.com');
```

## 5. Sign In at `/admin`
Visit `http://localhost:5173/admin`, sign in with your Supabase Auth email & password, and you can immediately:
- Upload your hero profile photo & About image.
- Add, edit, reorder, feature, publish/unpublish, and delete projects (with screenshot uploads).
- Manage Technical Skills, AI Tools, and Marquee visibility.
- Manage Services, Education, and Experience timelines.
- Update contact details, WhatsApp number, social links, and footer text.

## Security Notes
- Never commit `.env.local` or expose the Supabase `service_role` key in client code.
- Admin permissions are enforced in PostgreSQL RLS (`public.is_admin()`) and Supabase Storage policies — not just in the React UI.
