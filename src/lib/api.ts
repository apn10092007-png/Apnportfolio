import {
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCE,
  DEFAULT_PORTFOLIO_DATA,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  DEFAULT_SKILLS,
} from '@/data/defaultData';
import type {
  Education,
  Experience,
  PortfolioData,
  Profile,
  Project,
  Service,
  SiteSettings,
  Skill,
} from '@/types/portfolio';
import { isSupabaseConfigured, requireSupabase, supabase } from './supabase';

export async function fetchPublicPortfolioData(): Promise<PortfolioData> {
  if (!isSupabaseConfigured || !supabase) {
    return DEFAULT_PORTFOLIO_DATA;
  }

  try {
    const [profileRes, projectsRes, skillsRes, servicesRes, eduRes, expRes, settingsRes] =
      await Promise.all([
        supabase
          .from('profile')
          .select('id, hero_image_url, about_image_url')
          .eq('id', 1)
          .maybeSingle(),
        supabase
          .from('projects')
          .select('*')
          .eq('published', true)
          .order('display_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase
          .from('skills')
          .select('*')
          .eq('published', true)
          .order('display_order', { ascending: true }),
        supabase
          .from('services')
          .select('*')
          .eq('published', true)
          .order('display_order', { ascending: true }),
        supabase
          .from('education')
          .select('*')
          .eq('published', true)
          .order('display_order', { ascending: true }),
        supabase
          .from('experience')
          .select('*')
          .eq('published', true)
          .order('display_order', { ascending: true }),
        supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      ]);

    const profileImages = profileRes.data as
      | Pick<Profile, 'id' | 'hero_image_url' | 'about_image_url'>
      | null;

    return {
      // Hero and About text stay strictly frontend-controlled; Supabase supplies image URLs only.
      profile: {
        ...DEFAULT_PROFILE,
        hero_image_url: profileImages?.hero_image_url ?? null,
        about_image_url: profileImages?.about_image_url ?? null,
      },
      projects:
        !projectsRes.error && projectsRes.data ? (projectsRes.data as Project[]) : DEFAULT_PROJECTS,
      skills: !skillsRes.error && skillsRes.data ? (skillsRes.data as Skill[]) : DEFAULT_SKILLS,
      services:
        !servicesRes.error && servicesRes.data ? (servicesRes.data as Service[]) : DEFAULT_SERVICES,
      education:
        !eduRes.error && eduRes.data ? (eduRes.data as Education[]) : DEFAULT_EDUCATION,
      experience:
        !expRes.error && expRes.data ? (expRes.data as Experience[]) : DEFAULT_EXPERIENCE,
      settings: (settingsRes.data as SiteSettings | null) ?? DEFAULT_SETTINGS,
      source: 'supabase',
    };
  } catch (err) {
    console.warn('Supabase fetch failed, falling back to local defaults:', err);
    return DEFAULT_PORTFOLIO_DATA;
  }
}

/* =========================================================
 * Admin CRUD Helpers (RLS enforced in PostgreSQL)
 * ========================================================= */

export interface AdminCheckResult {
  authorized: boolean;
  error: string | null;
}

/**
 * Verifies whether the currently authenticated Supabase user is listed in public.admin_users.
 * Prefers the SECURITY DEFINER RPC `public.is_admin()` (uses auth.uid() server-side),
 * and falls back to a scoped SELECT on `public.admin_users` only if the RPC is unavailable.
 * Never swallows RLS/permission/network errors silently.
 */
export async function checkIsAdminUser(
  userId: string,
  userEmail?: string | null
): Promise<AdminCheckResult> {
  const client = requireSupabase();

  // 1. Primary check: server-side SECURITY DEFINER function using auth.uid()
  const rpcRes = await client.rpc('is_admin');
  if (!rpcRes.error && typeof rpcRes.data === 'boolean') {
    if (rpcRes.data === true) {
      return { authorized: true, error: null };
    }
    return { authorized: false, error: null };
  }

  // Only fall back to direct table read if the RPC function itself is missing
  const rpcMissing =
    rpcRes.error &&
    (rpcRes.error.code === 'PGRST202' ||
      rpcRes.error.code === '42883' ||
      /could not find the function|does not exist/i.test(rpcRes.error.message));

  if (rpcRes.error && !rpcMissing) {
    console.error('Admin RPC check error:', rpcRes.error);
    return {
      authorized: false,
      error: `Admin verification failed: ${rpcRes.error.message} (${rpcRes.error.code ?? 'error'})`,
    };
  }

  // 2. Fallback check: direct RLS-protected SELECT scoped to the authenticated user UUID
  const { data, error } = await client
    .from('admin_users')
    .select('user_id, email')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    console.error('Admin table check error:', error);
    return {
      authorized: false,
      error: `Unable to query public.admin_users: ${error.message} (${error.code ?? 'error'})`,
    };
  }

  if (!data?.user_id) {
    return { authorized: false, error: null };
  }

  // If both emails are present, confirm normalized match (UUID remains primary authority)
  if (
    userEmail &&
    typeof data.email === 'string' &&
    data.email.trim().length > 0 &&
    data.email.trim().toLowerCase() !== userEmail.trim().toLowerCase()
  ) {
    return {
      authorized: false,
      error:
        'Your user UUID was found in public.admin_users, but the email column does not match your signed-in account email.',
    };
  }

  return { authorized: true, error: null };
}

export async function adminFetchAll(): Promise<{
  profile: Profile | null;
  projects: Project[];
  skills: Skill[];
  services: Service[];
  education: Education[];
  experience: Experience[];
  settings: SiteSettings | null;
}> {
  const client = requireSupabase();
  const [profileRes, projectsRes, skillsRes, servicesRes, eduRes, expRes, settingsRes] =
    await Promise.all([
      client
        .from('profile')
        .select('id, hero_image_url, about_image_url')
        .eq('id', 1)
        .maybeSingle(),
      client
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: true }),
      client.from('skills').select('*').order('display_order', { ascending: true }),
      client.from('services').select('*').order('display_order', { ascending: true }),
      client.from('education').select('*').order('display_order', { ascending: true }),
      client.from('experience').select('*').order('display_order', { ascending: true }),
      client.from('site_settings').select('*').eq('id', 1).maybeSingle(),
    ]);

  const errors = [
    profileRes.error,
    projectsRes.error,
    skillsRes.error,
    servicesRes.error,
    eduRes.error,
    expRes.error,
    settingsRes.error,
  ].filter(Boolean);

  if (errors.length > 0) {
    throw new Error(errors[0]!.message);
  }

  const profileImages = profileRes.data as
    | Pick<Profile, 'id' | 'hero_image_url' | 'about_image_url'>
    | null;

  return {
    profile: profileImages
      ? {
          ...DEFAULT_PROFILE,
          hero_image_url: profileImages.hero_image_url ?? null,
          about_image_url: profileImages.about_image_url ?? null,
        }
      : null,
    projects: (projectsRes.data as Project[]) ?? [],
    skills: (skillsRes.data as Skill[]) ?? [],
    services: (servicesRes.data as Service[]) ?? [],
    education: (eduRes.data as Education[]) ?? [],
    experience: (expRes.data as Experience[]) ?? [],
    settings: (settingsRes.data as SiteSettings | null) ?? null,
  };
}

export interface ProfileImagePayload {
  hero_image_url: string | null;
  about_image_url: string | null;
}

/**
 * Updates only the Hero portrait and optional About visual URLs in Supabase.
 * Hero and About text remain frontend-controlled in src/data/staticContent.ts.
 */
export async function adminUpdateProfileImages(
  payload: ProfileImagePayload
): Promise<Pick<Profile, 'id' | 'hero_image_url' | 'about_image_url'>> {
  const client = requireSupabase();

  // Update image columns only when row id=1 already exists (never overwrites text columns).
  const { data: updated, error: updateError } = await client
    .from('profile')
    .update({
      hero_image_url: payload.hero_image_url,
      about_image_url: payload.about_image_url,
    })
    .eq('id', 1)
    .select('id, hero_image_url, about_image_url')
    .maybeSingle();

  if (updateError) throw new Error(updateError.message);
  if (updated) {
    return updated as Pick<Profile, 'id' | 'hero_image_url' | 'about_image_url'>;
  }

  // First-time insert fallback if row id=1 does not exist yet (satisfies NOT NULL schema columns).
  const { data: inserted, error: insertError } = await client
    .from('profile')
    .insert({
      ...DEFAULT_PROFILE,
      id: 1,
      hero_image_url: payload.hero_image_url,
      about_image_url: payload.about_image_url,
    })
    .select('id, hero_image_url, about_image_url')
    .single();

  if (insertError) throw new Error(insertError.message);
  return inserted as Pick<Profile, 'id' | 'hero_image_url' | 'about_image_url'>;
}

export async function adminUpsertSettings(
  payload: Omit<SiteSettings, 'updated_at'>
): Promise<SiteSettings> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('site_settings')
    .upsert({ ...payload, id: 1 }, { onConflict: 'id' })
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as SiteSettings;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export async function adminCreateProject(
  payload: Omit<Project, 'id' | 'created_at' | 'updated_at'>
): Promise<Project> {
  const client = requireSupabase();
  const { data, error } = await client.from('projects').insert(payload).select().single();
  if (error) throw new Error(error.message);
  return data as Project;
}

export async function adminUpdateProject(
  id: string,
  payload: Partial<Omit<Project, 'id' | 'created_at' | 'updated_at'>>
): Promise<Project> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('projects')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Project;
}

export async function adminDeleteProject(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('projects').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function adminCreateSkill(
  payload: Omit<Skill, 'id' | 'created_at'>
): Promise<Skill> {
  const client = requireSupabase();
  const { data, error } = await client.from('skills').insert(payload).select().single();
  if (error) throw new Error(error.message);
  return data as Skill;
}

export async function adminUpdateSkill(
  id: string,
  payload: Partial<Omit<Skill, 'id' | 'created_at'>>
): Promise<Skill> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('skills')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Skill;
}

export async function adminDeleteSkill(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('skills').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function adminCreateService(
  payload: Omit<Service, 'id' | 'created_at' | 'updated_at'>
): Promise<Service> {
  const client = requireSupabase();
  const { data, error } = await client.from('services').insert(payload).select().single();
  if (error) throw new Error(error.message);
  return data as Service;
}

export async function adminUpdateService(
  id: string,
  payload: Partial<Omit<Service, 'id' | 'created_at' | 'updated_at'>>
): Promise<Service> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('services')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Service;
}

export async function adminDeleteService(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('services').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function adminCreateEducation(
  payload: Omit<Education, 'id' | 'created_at'>
): Promise<Education> {
  const client = requireSupabase();
  const { data, error } = await client.from('education').insert(payload).select().single();
  if (error) throw new Error(error.message);
  return data as Education;
}

export async function adminUpdateEducation(
  id: string,
  payload: Partial<Omit<Education, 'id' | 'created_at'>>
): Promise<Education> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('education')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Education;
}

export async function adminDeleteEducation(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('education').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function adminCreateExperience(
  payload: Omit<Experience, 'id' | 'created_at'>
): Promise<Experience> {
  const client = requireSupabase();
  const { data, error } = await client.from('experience').insert(payload).select().single();
  if (error) throw new Error(error.message);
  return data as Experience;
}

export async function adminUpdateExperience(
  id: string,
  payload: Partial<Omit<Experience, 'id' | 'created_at'>>
): Promise<Experience> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('experience')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Experience;
}

export async function adminDeleteExperience(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('experience').delete().eq('id', id);
  if (error) throw new Error(error.message);
}
