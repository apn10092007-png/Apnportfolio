-- ============================================================
-- Migration 007: Split Public SELECT RLS Policies by Role
-- Project: fggcbjendyejywuwfdoy
--
-- Root cause:
--   003_fix_admin_auth.sql and 004_fix_table_grants.sql revoked
--   EXECUTE on public.is_admin() from PUBLIC and anon, while the
--   existing SELECT policies on projects, skills, services,
--   experience, and education still apply to PUBLIC and call
--   public.is_admin(). As a result, anonymous visitors receive:
--     HTTP 401 (42501: permission denied for function is_admin)
--
-- Security guarantees:
--   - Keeps RLS strictly ENABLED on all 5 tables.
--   - Does NOT grant anon EXECUTE on public.is_admin().
--   - Allows anon to SELECT only rows with published = true.
--   - Preserves authenticated/admin read access (published OR is_admin()).
--   - Preserves all existing INSERT, UPDATE, and DELETE policies untouched.
--   - Does NOT modify or delete any table data.
--   - Safe and idempotent (can be re-run without error).
-- ============================================================

-- 1. Ensure RLS remains enabled on all 5 tables
alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.services enable row level security;
alter table public.experience enable row level security;
alter table public.education enable row level security;

-- 2. Keep public.is_admin() locked down to authenticated only
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 3. PROJECTS
drop policy if exists "Public can read published projects" on public.projects;
drop policy if exists "Anon can read published projects" on public.projects;
drop policy if exists "Authenticated can read projects" on public.projects;

create policy "Anon can read published projects"
  on public.projects
  for select
  to anon
  using (published = true);

create policy "Authenticated can read projects"
  on public.projects
  for select
  to authenticated
  using (published = true or public.is_admin());

-- 4. SKILLS
drop policy if exists "Public can read published skills" on public.skills;
drop policy if exists "Anon can read published skills" on public.skills;
drop policy if exists "Authenticated can read skills" on public.skills;

create policy "Anon can read published skills"
  on public.skills
  for select
  to anon
  using (published = true);

create policy "Authenticated can read skills"
  on public.skills
  for select
  to authenticated
  using (published = true or public.is_admin());

-- 5. SERVICES
drop policy if exists "Public can read published services" on public.services;
drop policy if exists "Anon can read published services" on public.services;
drop policy if exists "Authenticated can read services" on public.services;

create policy "Anon can read published services"
  on public.services
  for select
  to anon
  using (published = true);

create policy "Authenticated can read services"
  on public.services
  for select
  to authenticated
  using (published = true or public.is_admin());

-- 6. EXPERIENCE
drop policy if exists "Public can read published experience" on public.experience;
drop policy if exists "Anon can read published experience" on public.experience;
drop policy if exists "Authenticated can read experience" on public.experience;

create policy "Anon can read published experience"
  on public.experience
  for select
  to anon
  using (published = true);

create policy "Authenticated can read experience"
  on public.experience
  for select
  to authenticated
  using (published = true or public.is_admin());

-- 7. EDUCATION
drop policy if exists "Public can read published education" on public.education;
drop policy if exists "Anon can read published education" on public.education;
drop policy if exists "Authenticated can read education" on public.education;

create policy "Anon can read published education"
  on public.education
  for select
  to anon
  using (published = true);

create policy "Authenticated can read education"
  on public.education
  for select
  to authenticated
  using (published = true or public.is_admin());

-- 8. Reload PostgREST schema & policy cache
notify pgrst, 'reload schema';
