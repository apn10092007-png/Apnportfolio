import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  Cpu,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Settings,
} from 'lucide-react';
import { toast } from 'sonner';
import { ProjectsPanel } from '@/components/admin/ProjectsPanel';
import { ServicesPanel } from '@/components/admin/ServicesPanel';
import { SettingsPanel } from '@/components/admin/SettingsPanel';
import { SkillsPanel } from '@/components/admin/SkillsPanel';
import { TimelinePanel } from '@/components/admin/TimelinePanel';
import { useAuth } from '@/context/AuthContext';
import { usePortfolio } from '@/context/PortfolioContext';
import { DEFAULT_SETTINGS } from '@/data/defaultData';
import { adminFetchAll } from '@/lib/api';
import type {
  Education,
  Experience,
  Project,
  Service,
  SiteSettings,
  Skill,
} from '@/types/portfolio';

type AdminTab =
  | 'overview'
  | 'projects'
  | 'skills'
  | 'services'
  | 'timeline'
  | 'settings';

const TABS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'timeline', label: 'Timeline', icon: GraduationCap },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Admin() {
  const { user, isAdmin, loading: authLoading, configured, signIn, signOut } = useAuth();
  const { refresh: refreshPublic } = usePortfolio();

  // Prevent search engines from indexing /admin (restores previous head tags on unmount)
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Admin | Aathipriyan R';

    let robotsTag = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const createdRobots = !robotsTag;
    const prevRobots = robotsTag?.getAttribute('content') ?? null;
    if (!robotsTag) {
      robotsTag = document.createElement('meta');
      robotsTag.setAttribute('name', 'robots');
      document.head.appendChild(robotsTag);
    }
    robotsTag.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = prevTitle;
      if (createdRobots) {
        robotsTag?.remove();
      } else if (prevRobots !== null) {
        robotsTag?.setAttribute('content', prevRobots);
      } else {
        robotsTag?.removeAttribute('content');
      }
    };
  }, []);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [dataLoading, setDataLoading] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  const loadAdminData = useCallback(async () => {
    setDataLoading(true);
    try {
      const res = await adminFetchAll();
      setProjects(res.projects);
      setSkills(res.skills);
      setServices(res.services);
      setEducation(res.education);
      setExperience(res.experience);
      if (res.settings) setSettings(res.settings);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to load admin data.');
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin && configured) {
      void loadAdminData();
    }
  }, [isAdmin, configured, loadAdminData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error('Enter your email and password.');
      return;
    }
    setSigningIn(true);
    try {
      const { error } = await signIn(email.trim(), password);
      if (error) {
        toast.error(error);
      } else {
        toast.success('Signed in to admin dashboard.');
        setPassword('');
      }
    } finally {
      setSigningIn(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-primary" />
      </div>
    );
  }

  // Unauthenticated or unconfigured login screen (NO public registration!)
  if (!user || !isAdmin || !configured) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="rounded-[32px] border border-border bg-card p-8 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Lock className="h-6 w-6" />
            </div>

            <h1 className="mt-5 text-2xl font-extrabold tracking-tight">Admin Dashboard</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Private content management for authorized administrators only.
            </p>

            {!configured && (
              <div className="mt-5 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-amber-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  Supabase Credentials Not Configured
                </div>
                <p>
                  Copy <code className="font-mono">.env.example</code> to{' '}
                  <code className="font-mono">.env.local</code>, add your{' '}
                  <code className="font-mono">VITE_SUPABASE_URL</code> and{' '}
                  <code className="font-mono">VITE_SUPABASE_ANON_KEY</code>, and run the SQL
                  migrations in <code className="font-mono">supabase/migrations/</code>.
                </p>
                <p>
                  See <code className="font-mono">SUPABASE_SETUP.md</code> for complete instructions.
                </p>
              </div>
            )}

            <form onSubmit={(e) => void handleLogin(e)} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-sm font-semibold">
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  disabled={!configured}
                  className="w-full rounded-full border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
                  required
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  disabled={!configured}
                  className="w-full rounded-full border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={signingIn || !configured}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
              >
                {signingIn && <Loader2 className="h-4 w-4 animate-spin" />}
                Sign In
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const publishedProjects = projects.filter((p) => p.published).length;
  const draftProjects = projects.length - publishedProjects;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-border bg-card p-5 flex flex-col justify-between gap-6">
        <div>
          <div className="flex items-center justify-between lg:block">
            <div>
              <p className="text-lg font-extrabold tracking-tight text-foreground">
                Portfolio Admin
              </p>
              <p className="truncate text-xs text-muted-foreground mt-0.5">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={() => void signOut()}
              className="lg:hidden rounded-full border border-border p-2 text-muted-foreground hover:text-red-400"
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-5 flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-2 pt-4 border-t border-border">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-semibold hover:border-primary hover:text-primary"
          >
            View Live Site
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full">
        {dataLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="h-7 w-7 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {tab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight">Dashboard Overview</h1>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Changes saved here update your public portfolio dynamically through Supabase.
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-3xl border border-border bg-card p-5">
                    <p className="text-xs font-medium text-muted-foreground">Total Projects</p>
                    <p className="mt-2 text-3xl font-extrabold text-foreground">
                      {projects.length}
                    </p>
                  </div>
                  <div className="rounded-3xl border border-border bg-card p-5">
                    <p className="text-xs font-medium text-muted-foreground">Published</p>
                    <p className="mt-2 text-3xl font-extrabold text-primary">
                      {publishedProjects}
                    </p>
                  </div>
                  <div className="rounded-3xl border border-border bg-card p-5">
                    <p className="text-xs font-medium text-muted-foreground">Drafts</p>
                    <p className="mt-2 text-3xl font-extrabold text-foreground">{draftProjects}</p>
                  </div>
                  <div className="rounded-3xl border border-border bg-card p-5">
                    <p className="text-xs font-medium text-muted-foreground">Total Skills</p>
                    <p className="mt-2 text-3xl font-extrabold text-foreground">{skills.length}</p>
                  </div>
                </div>

                <div className="rounded-3xl border border-border bg-card p-6">
                  <h2 className="text-lg font-bold">Quick Actions</h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {TABS.filter((t) => t.id !== 'overview').map((t) => {
                      const Icon = t.icon;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTab(t.id)}
                          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium hover:border-primary hover:text-primary"
                        >
                          <Icon className="h-4 w-4" />
                          Manage {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {tab === 'projects' && (
              <ProjectsPanel
                projects={projects}
                onChange={(next) => {
                  setProjects(next);
                  void refreshPublic();
                }}
              />
            )}

            {tab === 'skills' && (
              <SkillsPanel
                skills={skills}
                onChange={(next) => {
                  setSkills(next);
                  void refreshPublic();
                }}
              />
            )}

            {tab === 'services' && (
              <ServicesPanel
                services={services}
                onChange={(next) => {
                  setServices(next);
                  void refreshPublic();
                }}
              />
            )}

            {tab === 'timeline' && (
              <TimelinePanel
                education={education}
                experience={experience}
                onEducationChange={(next) => {
                  setEducation(next);
                  void refreshPublic();
                }}
                onExperienceChange={(next) => {
                  setExperience(next);
                  void refreshPublic();
                }}
              />
            )}

            {tab === 'settings' && (
              <SettingsPanel
                settings={settings}
                onSaved={(next) => {
                  setSettings(next);
                  void refreshPublic();
                }}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
