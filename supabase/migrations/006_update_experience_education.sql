-- Migration 006: Update Experience and Education to finalized content
-- Idempotent: updates existing matching rows in place, inserts missing ones,
-- and prevents duplicate records. Keeps RLS enabled and policies unchanged.

-- 1. Experience: remove organization text and keep exact 2 finalized entries
do $$
declare
  exp1_id uuid;
  exp2_id uuid;
begin
  select id into exp1_id
  from public.experience
  where lower(trim(role)) = 'freelance web developer'
  order by display_order asc, created_at asc
  limit 1;

  if exp1_id is not null then
    update public.experience
    set
      role = 'Freelance Web Developer',
      organization = '',
      description = 'Building responsive web applications for real-world clients.',
      display_order = 1,
      published = true
    where id = exp1_id;

    delete from public.experience
    where lower(trim(role)) = 'freelance web developer'
      and id <> exp1_id;
  else
    insert into public.experience (role, organization, description, start_date, end_date, display_order, published)
    values (
      'Freelance Web Developer',
      '',
      'Building responsive web applications for real-world clients.',
      null,
      null,
      1,
      true
    );
  end if;

  select id into exp2_id
  from public.experience
  where lower(trim(role)) = 'personal projects'
  order by display_order asc, created_at asc
  limit 1;

  if exp2_id is not null then
    update public.experience
    set
      role = 'Personal Projects',
      organization = '',
      description = 'Developing web applications like ShopSphere and SpendWise.',
      display_order = 2,
      published = true
    where id = exp2_id;

    delete from public.experience
    where lower(trim(role)) = 'personal projects'
      and id <> exp2_id;
  else
    insert into public.experience (role, organization, description, start_date, end_date, display_order, published)
    values (
      'Personal Projects',
      '',
      'Developing web applications like ShopSphere and SpendWise.',
      null,
      null,
      2,
      true
    );
  end if;
end $$;

-- 2. Education: update existing entries in place and avoid duplicates
do $$
declare
  edu1_id uuid;
  edu2_id uuid;
begin
  select id into edu1_id
  from public.education
  where lower(trim(degree)) like '%full stack bootcamp%'
     or lower(trim(institution)) like '%udemy%'
  order by display_order asc, created_at asc
  limit 1;

  if edu1_id is not null then
    update public.education
    set
      degree = 'Full Stack Bootcamp & UI/UX Bootcamp',
      field_of_study = '',
      institution = 'Udemy | Vel Technologies',
      description = '',
      display_order = 1,
      published = true
    where id = edu1_id;

    delete from public.education
    where (lower(trim(degree)) like '%full stack bootcamp%' or lower(trim(institution)) like '%udemy%')
      and id <> edu1_id;
  else
    insert into public.education (institution, degree, field_of_study, start_year, end_year, description, display_order, published)
    values (
      'Udemy | Vel Technologies',
      'Full Stack Bootcamp & UI/UX Bootcamp',
      '',
      null,
      null,
      '',
      1,
      true
    );
  end if;

  select id into edu2_id
  from public.education
  where lower(trim(institution)) like '%s.a. engineering college%'
     or lower(trim(degree)) like '%b.tech%'
  order by display_order asc, created_at asc
  limit 1;

  if edu2_id is not null then
    update public.education
    set
      degree = 'B.Tech – Information Technology',
      field_of_study = '',
      institution = 'S.A. Engineering College',
      description = 'Pre-Final Year Student.',
      display_order = 2,
      published = true
    where id = edu2_id;

    delete from public.education
    where (lower(trim(institution)) like '%s.a. engineering college%' or lower(trim(degree)) like '%b.tech%')
      and id <> edu2_id;
  else
    insert into public.education (institution, degree, field_of_study, start_year, end_year, description, display_order, published)
    values (
      'S.A. Engineering College',
      'B.Tech – Information Technology',
      '',
      null,
      null,
      'Pre-Final Year Student.',
      2,
      true
    );
  end if;
end $$;
