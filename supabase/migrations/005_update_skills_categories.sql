-- Migration 005: Switch Skills categories to ('design', 'tech')
-- Replaces old 'technical' and 'ai_tools' categories with:
--   1. Design Skills (14 exact reference items)
--   2. Tech Skills (16 portfolio technical skills)
-- Keeps RLS enabled and all existing policies untouched.

begin;

do $$
declare
  constraint_name text;
begin
  select c.conname into constraint_name
  from pg_constraint c
  join pg_class t on t.oid = c.conrelid
  join pg_namespace n on n.oid = t.relnamespace
  where n.nspname = 'public'
    and t.relname = 'skills'
    and c.contype = 'c'
    and pg_get_constraintdef(c.oid) like '%category%';

  if constraint_name is not null then
    execute format('alter table public.skills drop constraint %I', constraint_name);
  end if;
end $$;

-- Remove legacy skill rows and seed the exact 14 Design + 16 Tech skills
delete from public.skills;

alter table public.skills
  add constraint skills_category_check check (category in ('design', 'tech'));

insert into public.skills (name, category, show_in_marquee, display_order, published) values
  -- Design Skills (14)
  ('UX Research', 'design', false, 1, true),
  ('Design Thinking', 'design', false, 2, true),
  ('User Personas', 'design', false, 3, true),
  ('User Journeys', 'design', false, 4, true),
  ('Information Architecture', 'design', false, 5, true),
  ('Wireframing', 'design', false, 6, true),
  ('High-Fidelity UI Design', 'design', false, 7, true),
  ('Interaction Design', 'design', false, 8, true),
  ('Design Systems', 'design', false, 9, true),
  ('Accessibility (WCAG)', 'design', false, 10, true),
  ('Usability Testing', 'design', false, 11, true),
  ('Prototyping (Figma)', 'design', false, 12, true),
  ('Visual Design', 'design', false, 13, true),
  ('Branding', 'design', false, 14, true),
  -- Tech Skills (16)
  ('React.js', 'tech', true, 15, true),
  ('Next.js', 'tech', true, 16, true),
  ('JavaScript', 'tech', true, 17, true),
  ('HTML', 'tech', true, 18, true),
  ('CSS', 'tech', true, 19, true),
  ('TypeScript', 'tech', true, 20, true),
  ('Tailwind CSS', 'tech', true, 21, true),
  ('Supabase', 'tech', true, 22, true),
  ('SQL', 'tech', true, 23, true),
  ('Python', 'tech', true, 24, true),
  ('Java', 'tech', true, 25, true),
  ('Vite', 'tech', true, 26, true),
  ('Figma', 'tech', true, 27, true),
  ('Git', 'tech', true, 28, true),
  ('GitHub', 'tech', true, 29, true),
  ('Vercel', 'tech', true, 30, true);

commit;
