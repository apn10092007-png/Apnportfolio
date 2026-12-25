import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { checkIsAdminUser } from '@/lib/api';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  configured: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const isSigningInRef = useRef(false);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;
    let deferredTimer: number | null = null;

    const syncAdminStatus = async (nextSession: Session | null) => {
      if (!mounted) return;
      try {
        if (nextSession?.user) {
          const result = await checkIsAdminUser(nextSession.user.id, nextSession.user.email);
          if (!mounted) return;
          if (result.authorized) {
            setSession(nextSession);
            setIsAdmin(true);
          } else {
            if (result.error) {
              console.error('Admin session verification failed:', result.error);
            }
            setSession(null);
            setIsAdmin(false);
          }
        } else {
          setSession(null);
          setIsAdmin(false);
        }
      } catch (err) {
        console.error('Failed to verify admin session:', err);
        if (mounted) {
          setSession(null);
          setIsAdmin(false);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void supabase.auth
      .getSession()
      .then(({ data }) => {
        void syncAdminStatus(data.session);
      })
      .catch((err) => {
        console.error('Failed to restore Supabase auth session:', err);
        if (mounted) {
          setSession(null);
          setIsAdmin(false);
          setLoading(false);
        }
      });

    const { data: subscription } = supabase.auth.onAuthStateChange((event, nextSession) => {
      // Avoid racing with signIn()'s explicit authorization check
      if (isSigningInRef.current && (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED')) {
        return;
      }
      // Defer DB queries outside the auth callback to prevent supabase-js v2 auth-lock deadlocks
      if (deferredTimer !== null) {
        window.clearTimeout(deferredTimer);
      }
      deferredTimer = window.setTimeout(() => {
        void syncAdminStatus(nextSession);
      }, 0);
    });

    return () => {
      mounted = false;
      if (deferredTimer !== null) {
        window.clearTimeout(deferredTimer);
      }
      subscription.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string): Promise<{ error: string | null }> => {
    if (!supabase) {
      return { error: 'Supabase is not configured yet. Follow SUPABASE_SETUP.md to connect.' };
    }

    isSigningInRef.current = true;
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        return { error: error.message };
      }

      if (!data.user || !data.session) {
        return { error: 'Authentication succeeded, but no active session was returned.' };
      }

      const result = await checkIsAdminUser(data.user.id, data.user.email);
      if (!result.authorized) {
        await supabase.auth.signOut();
        setSession(null);
        setIsAdmin(false);
        return {
          error:
            result.error ??
            'This account is authenticated, but it is not authorized in public.admin_users. Add your user UUID via SQL Editor.',
        };
      }

      setSession(data.session);
      setIsAdmin(true);
      return { error: null };
    } catch (err) {
      setSession(null);
      setIsAdmin(false);
      return {
        error: err instanceof Error ? err.message : 'Unable to sign in. Please try again.',
      };
    } finally {
      isSigningInRef.current = false;
    }
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        isAdmin,
        loading,
        configured: isSupabaseConfigured,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
