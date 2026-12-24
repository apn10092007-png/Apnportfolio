-- ============================================================
-- Aathipriyan R. Developer Portfolio — Initial Seed Data
-- Run AFTER 001_initial_schema.sql
-- Safe to re-run (idempotent upserts / guarded inserts).
-- ============================================================

-- 1. Profile
insert into public.profile (
  id, name, role, hero_line_1, hero_line_2, introduction,
  hero_image_url, about_heading, about_text, about_image_url,
  email, primary_cta_label, primary_cta_link, secondary_cta_label, secondary_cta_link
) values (
  1,
  'Aathipriyan R.',
  'Full Stack Developer | Freelance Web Developer',
  'FULL STACK',
  'DEVELOPER',
  'I am a 3rd-year B.Tech Information Technology student passionate about building modern, responsive and user-friendly web applications. I enjoy turning ideas into functional digital experiences through frontend and full-stack development.',
  null,
  'Hi, I''m Aathipriyan',
  'I''m Aathipriyan R., a 3rd-year B.Tech Information Technology student at S.A. Engineering College. I focus on building responsive web applications and creating clean, user-friendly digital experiences.',
  null,
  'aathipriyan2007@gmail.com',
  'View My Work',
  '/work',
  'Contact Me',
  '/#contact'
)
on conflict (id) do nothing;

-- 2. Projects
insert into public.projects (
  title, slug, description, category, technologies, project_url, thumbnail_url, featured, published, display_order
) values
(
  'Pudugai Wellness Center',
  'pudugai-wellness-center',
  'Wellness center web application with an admin dashboard.',
  'Client Project',
  array['React', 'Vite', 'Supabase'],
  'https://pwconline.site/',
  null,
  true,
  true,
  1
),
(
  'Blue Moon Builders',
  'blue-moon-builders',
  'Business web application with an admin dashboard.',
  'Client Project',
  array[]::text[],
  'https://blue-moon-builders.vercel.app/',
  null,
  true,
  true,
  2
),
(
  'ShopSphere',
  'shopsphere',
  'E-commerce web application with an admin portal.',
  'Personal Project',
  array[]::text[],
  'https://apnx.vercel.app/',
  null,
  true,
  true,
  3
),
(
  'SpendWise',
  'spendwise',
  'Personal expense tracking web application.',
  'Personal Project',
  array[]::text[],
  'https://expense-traker-xi.vercel.app/',
  null,
  true,
  true,
  4
)
on conflict (slug) do nothing;

-- 3. Skills (only insert if table is currently empty)
do $$
begin
  if not exists (select 1 from public.skills) then
    insert into public.skills (name, category, show_in_marquee, display_order, published) values
      ('React.js', 'technical', true, 1, true),
      ('Next.js', 'technical', true, 2, true),
      ('JavaScript', 'technical', true, 3, true),
      ('HTML', 'technical', true, 4, true),
      ('CSS', 'technical', true, 5, true),
      ('Supabase', 'technical', true, 6, true),
      ('SQL', 'technical', true, 7, true),
      ('Python', 'technical', true, 8, true),
      ('Java', 'technical', true, 9, true),
      ('Figma', 'technical', true, 10, true),
      ('Git', 'technical', true, 11, true),
      ('GitHub', 'technical', true, 12, true),
      ('Vercel', 'technical', true, 13, true),
      ('ChatGPT', 'ai_tools', true, 14, true),
      ('Claude', 'ai_tools', true, 15, true),
      ('Cursor AI', 'ai_tools', true, 16, true),
      ('Antigravity', 'ai_tools', true, 17, true),
      ('Codex', 'ai_tools', true, 18, true),
      ('Claude Code', 'ai_tools', true, 19, true);
  end if;
end $$;

-- 4. Services (only insert if table is currently empty)
do $$
begin
  if not exists (select 1 from public.services) then
    insert into public.services (title, description, highlights, display_order, published) values
      (
        'UX/UI Design',
        '',
        array['User-Centered Design', 'Wireframes & Prototypes', 'Design Systems', 'Usability Testing'],
        1, true
      ),
      (
        'Web Development',
        '',
        array['Code Implementation', 'Performance Optimization', 'Full Responsiveness', 'Clean, Scalable Codebase'],
        2, true
      ),
      (
        'Scalable Design System',
        '',
        array['Component Library Creation', 'High-Fidelity Design & Prototyping', 'Interaction Design', 'Accessibility (WCAG) Compliance'],
        3, true
      );
  end if;
end $$;

-- 5. Education (only insert if table is currently empty)
do $$
begin
  if not exists (select 1 from public.education) then
    insert into public.education (institution, degree, field_of_study, start_year, end_year, description, display_order, published) values
      (
        'S.A. Engineering College',
        'B.Tech',
        'Information Technology',
        null,
        null,
        'Currently pursuing 3rd year of B.Tech in Information Technology, focusing on web development and modern software engineering.',
        1, true
      );
  end if;
end $$;

-- 6. Experience (honest client project development — no invented company/dates)
do $$
begin
  if not exists (select 1 from public.experience) then
    insert into public.experience (role, organization, description, start_date, end_date, display_order, published) values
      (
        'Freelance Web Developer',
        'Client Projects',
        'Built and deployed web applications with admin dashboards for Pudugai Wellness Center and Blue Moon Builders.',
        null,
        null,
        1, true
      );
  end if;
end $$;

-- 7. Site Settings
insert into public.site_settings (
  id, default_theme, email, whatsapp_country_code, whatsapp_number,
  linkedin_url, github_url, instagram_url, x_url, youtube_url, behance_url,
  footer_tagline, copyright_text
) values (
  1,
  'dark',
  'aathipriyan2007@gmail.com',
  '+91',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  'Full Stack Developer',
  'All rights reserved ⋅ Built by Aathipriyan R.'
)
on conflict (id) do nothing;
