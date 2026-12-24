-- ============================================================
-- Fix Missing Table Grants Across Portfolio Tables (Safe / Idempotent)
-- Project: fggcbjendyejywuwfdoy
-- Root cause found by live REST probe:
--   All 8 tables returned HTTP 401 (code 42501: permission denied for table)
--   for the anon role, preventing the public portfolio from reading live data.
--
-- Security guarantees:
--   - Keeps RLS strictly ENABLED on every table.
--   - Does NOT drop or recreate any tables or delete any data.
--   - `admin_users` stays completely blocked from public/anon.
--   - `authenticated` writes remain enforced strictly by `public.is_admin()` RLS policies.
-- ============================================================

-- 1. Schema usage
grant usage on schema public to anon, authenticated;

-- 2. Keep RLS enabled on all 8 tables
alter table public.admin_users enable row level security;
alter table public.profile enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.services enable row level security;
alter table public.education enable row level security;
alter table public.experience enable row level security;
alter table public.site_settings enable row level security;

-- 3. Admin allowlist: ZERO anon/public access; authenticated may ONLY SELECT own row (via RLS)
revoke all on table public.admin_users from public, anon, authenticated;
grant select on table public.admin_users to authenticated;

drop policy if exists "Admins can view own admin record" on public.admin_users;
create policy "Admins can view own admin record"
  on public.admin_users
  for select
  to authenticated
  using (auth.uid() = user_id);

-- 4. Lock down public.is_admin() execution to authenticated users only
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 5. Public portfolio tables: anon gets SELECT only (filtered by published = true RLS policies)
grant select on table public.profile to anon;
grant select on table public.projects to anon;
grant select on table public.skills to anon;
grant select on table public.services to anon;
grant select on table public.education to anon;
grant select on table public.experience to anon;
grant select on table public.site_settings to anon;

-- 6. Authenticated users: grants required by Admin Dashboard (all writes still gated by public.is_admin() RLS)
grant select, insert, update, delete on table public.profile to authenticated;
grant select, insert, update, delete on table public.projects to authenticated;
grant select, insert, update, delete on table public.skills to authenticated;
grant select, insert, update, delete on table public.services to authenticated;
grant select, insert, update, delete on table public.education to authenticated;
grant select, insert, update, delete on table public.experience to authenticated;
grant select, insert, update, delete on table public.site_settings to authenticated;

-- 7. Reload PostgREST schema & privilege cache
notify pgrst, 'reload schema';
