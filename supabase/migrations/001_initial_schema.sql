-- ============================================================
-- Aathipriyan R. Developer Portfolio — Initial Schema & RLS
-- Run this in Supabase Dashboard → SQL Editor
-- ============================================================

-- Extensions
create extension if not exists "pgcrypto";

-- Helper: updated_at trigger
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================
-- 1. ADMIN ALLOWLIST (enforces authorized-admin-only writes)
-- Public sign-ups are NEVER granted admin access automatically.
-- Add your Auth user UUID in Supabase SQL Editor after creating
-- your admin account in Authentication → Users.
-- ============================================================
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Admins can view own admin record" on public.admin_users;
create policy "Admins can view own admin record"
  on public.admin_users
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Security-definer helper for RLS checks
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

-- ============================================================
-- 2. PROFILE (single-row config: id = 1)
-- ============================================================
create table if not exists public.profile (
  id integer primary key default 1 check (id = 1),
  name text not null,
  role text not null,
  hero_line_1 text not null default 'FULL STACK',
  hero_line_2 text not null default 'DEVELOPER',
  introduction text not null,
  hero_image_url text,
  about_heading text not null default 'Hi, I''m Aathipriyan',
  about_text text not null,
  about_image_url text,
  email text not null,
  primary_cta_label text not null default 'View My Work',
  primary_cta_link text not null default '/work',
  secondary_cta_label text not null default 'Contact Me',
  secondary_cta_link text not null default '/#contact',
  updated_at timestamptz not null default now()
);

alter table public.profile enable row level security;

drop trigger if exists set_profile_updated_at on public.profile;
create trigger set_profile_updated_at
  before update on public.profile
  for each row execute function public.handle_updated_at();

drop policy if exists "Public can read profile" on public.profile;
create policy "Public can read profile"
  on public.profile for select
  using (true);

drop policy if exists "Admins can insert profile" on public.profile;
create policy "Admins can insert profile"
  on public.profile for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update profile" on public.profile;
create policy "Admins can update profile"
  on public.profile for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete profile" on public.profile;
create policy "Admins can delete profile"
  on public.profile for delete
  to authenticated
  using (public.is_admin());

-- ============================================================
-- 3. PROJECTS
-- ============================================================
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text not null default '',
  category text not null default 'Personal Project',
  technologies text[] not null default '{}',
  project_url text not null,
  thumbnail_url text,
  featured boolean not null default false,
  published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
  before update on public.projects
  for each row execute function public.handle_updated_at();

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select
  using (published = true or public.is_admin());

drop policy if exists "Admins can insert projects" on public.projects;
create policy "Admins can insert projects"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update projects" on public.projects;
create policy "Admins can update projects"
  on public.projects for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete projects" on public.projects;
create policy "Admins can delete projects"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- ============================================================
-- 4. SKILLS (technical & ai_tools; optionally shown in marquee)
-- ============================================================
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('technical', 'ai_tools')),
  icon text,
  show_in_marquee boolean not null default true,
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.skills enable row level security;

drop policy if exists "Public can read published skills" on public.skills;
create policy "Public can read published skills"
  on public.skills for select
  using (published = true or public.is_admin());

drop policy if exists "Admins can insert skills" on public.skills;
create policy "Admins can insert skills"
  on public.skills for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update skills" on public.skills;
create policy "Admins can update skills"
  on public.skills for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete skills" on public.skills;
create policy "Admins can delete skills"
  on public.skills for delete
  to authenticated
  using (public.is_admin());

-- ============================================================
-- 5. SERVICES (scroll-stacking cards)
-- ============================================================
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  highlights text[] not null default '{}',
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.services enable row level security;

drop trigger if exists set_services_updated_at on public.services;
create trigger set_services_updated_at
  before update on public.services
  for each row execute function public.handle_updated_at();

drop policy if exists "Public can read published services" on public.services;
create policy "Public can read published services"
  on public.services for select
  using (published = true or public.is_admin());

drop policy if exists "Admins can insert services" on public.services;
create policy "Admins can insert services"
  on public.services for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update services" on public.services;
create policy "Admins can update services"
  on public.services for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete services" on public.services;
create policy "Admins can delete services"
  on public.services for delete
  to authenticated
  using (public.is_admin());

-- ============================================================
-- 6. EDUCATION
-- ============================================================
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  degree text not null,
  field_of_study text not null default '',
  start_year text,
  end_year text,
  description text not null default '',
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.education enable row level security;

drop policy if exists "Public can read published education" on public.education;
create policy "Public can read published education"
  on public.education for select
  using (published = true or public.is_admin());

drop policy if exists "Admins can insert education" on public.education;
create policy "Admins can insert education"
  on public.education for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update education" on public.education;
create policy "Admins can update education"
  on public.education for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete education" on public.education;
create policy "Admins can delete education"
  on public.education for delete
  to authenticated
  using (public.is_admin());

-- ============================================================
-- 7. EXPERIENCE
-- ============================================================
create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  organization text not null,
  description text not null default '',
  start_date text,
  end_date text,
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.experience enable row level security;

drop policy if exists "Public can read published experience" on public.experience;
create policy "Public can read published experience"
  on public.experience for select
  using (published = true or public.is_admin());

drop policy if exists "Admins can insert experience" on public.experience;
create policy "Admins can insert experience"
  on public.experience for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update experience" on public.experience;
create policy "Admins can update experience"
  on public.experience for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete experience" on public.experience;
create policy "Admins can delete experience"
  on public.experience for delete
  to authenticated
  using (public.is_admin());

-- ============================================================
-- 8. SITE SETTINGS (single-row config: id = 1)
-- ============================================================
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  default_theme text not null default 'dark' check (default_theme in ('dark', 'light')),
  email text not null,
  whatsapp_country_code text not null default '+91',
  whatsapp_number text not null default '',
  linkedin_url text not null default '',
  github_url text not null default '',
  instagram_url text not null default '',
  x_url text not null default '',
  youtube_url text not null default '',
  behance_url text not null default '',
  footer_tagline text not null default 'Full Stack Developer',
  copyright_text text not null default 'All rights reserved ⋅ Built by Aathipriyan R.',
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

drop policy if exists "Public can read site_settings" on public.site_settings;
create policy "Public can read site_settings"
  on public.site_settings for select
  using (true);

drop policy if exists "Admins can insert site_settings" on public.site_settings;
create policy "Admins can insert site_settings"
  on public.site_settings for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update site_settings" on public.site_settings;
create policy "Admins can update site_settings"
  on public.site_settings for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete site_settings" on public.site_settings;
create policy "Admins can delete site_settings"
  on public.site_settings for delete
  to authenticated
  using (public.is_admin());

-- ============================================================
-- 9. SUPABASE STORAGE BUCKETS & POLICIES
-- Single public-read bucket with admin-only write policies.
-- Folders used: profile/, projects/, assets/
-- ============================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

drop policy if exists "Admins can upload portfolio media" on storage.objects;
create policy "Admins can upload portfolio media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-media' and public.is_admin());

drop policy if exists "Admins can update portfolio media" on storage.objects;
create policy "Admins can update portfolio media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin())
  with check (bucket_id = 'portfolio-media' and public.is_admin());

drop policy if exists "Admins can delete portfolio media" on storage.objects;
create policy "Admins can delete portfolio media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin());
