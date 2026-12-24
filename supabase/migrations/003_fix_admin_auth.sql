-- ============================================================
-- Fix Admin Authorization Grants, Policy & RPC (Safe / Idempotent)
-- Run in Supabase Dashboard → SQL Editor
-- Does NOT drop or recreate tables. Keeps RLS enabled.
-- Never grants public/anon read access to public.admin_users.
-- ============================================================

-- 1. Keep RLS strictly enabled on public.admin_users
alter table public.admin_users enable row level security;

-- 2. Lock down grants: NO anon access; authenticated users may ONLY read their own row via RLS
revoke all on table public.admin_users from public, anon;
grant select on table public.admin_users to authenticated;

-- 3. Ensure the self-read RLS policy exists
drop policy if exists "Admins can view own admin record" on public.admin_users;
create policy "Admins can view own admin record"
  on public.admin_users
  for select
  to authenticated
  using (auth.uid() = user_id);

-- 4. Ensure public.is_admin() uses auth.uid() safely inside PostgreSQL
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 5. Refresh PostgREST schema cache so the RPC/grants take effect immediately
notify pgrst, 'reload schema';
