import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  api,
  clearSessionTokenCache,
  getCachedProfileSync,
  invalidateUserApiCache,
} from '../api/client';
import { isSupabaseConfigured, supabase } from '../services/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState(null);
  const activeUserIdRef = useRef(null);

  const loadProfile = useCallback(async (activeSession, { bypassCache = false } = {}) => {
    if (!activeSession) {
      setProfile(null);
      setProfileError(null);
      return null;
    }
    try {
      const data = await api.getProfile({ bypassCache });
      setProfile(data);
      setProfileError(null);
      return data;
    } catch (err) {
      setProfileError(err.message || 'Could not load student profile');
      return null;
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      if (!isSupabaseConfigured || !supabase) {
        if (mounted) setLoading(false);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      const activeSession = data?.session || null;
      const uid = activeSession?.user?.id || null;
      activeUserIdRef.current = uid;
      setSession(activeSession);
      setUser(activeSession?.user || null);

      if (activeSession && uid) {
        const cached = getCachedProfileSync(uid);
        if (cached) {
          // Instant hydration on reload; refresh quietly in background
          setProfile(cached);
          setLoading(false);
          loadProfile(activeSession);
          return;
        }
        await loadProfile(activeSession);
      }
      if (mounted) setLoading(false);
    }

    initAuth();

    if (!supabase) return () => {};

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, newSession) => {
      if (!mounted) return;
      clearSessionTokenCache();

      const nextUid = newSession?.user?.id || null;
      if (newSession && nextUid) {
        const isSameUser = activeUserIdRef.current === nextUid;
        activeUserIdRef.current = nextUid;
        setSession(newSession);
        setUser(newSession.user || null);

        // Skip redundant blocking profile refetch on INITIAL_SESSION or token refresh for same user
        if (isSameUser && (event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED')) {
          if (mounted) setLoading(false);
          return;
        }

        const cached = getCachedProfileSync(nextUid);
        if (cached) {
          setProfile(cached);
          setLoading(false);
          loadProfile(newSession);
          return;
        }

        setProfileLoading(true);
        await loadProfile(newSession);
        if (mounted) setProfileLoading(false);
      } else {
        activeUserIdRef.current = null;
        invalidateUserApiCache();
        setSession(null);
        setUser(null);
        setProfile(null);
        setProfileLoading(false);
      }
      if (mounted) setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadProfile]);

  const signOut = useCallback(async () => {
    clearSessionTokenCache();
    invalidateUserApiCache();
    activeUserIdRef.current = null;
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setUser(null);
    setProfile(null);
  }, []);

  const refreshProfile = useCallback(
    () => loadProfile(session, { bypassCache: true }),
    [loadProfile, session]
  );

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        profile,
        loading,
        profileLoading,
        profileError,
        isSupabaseConfigured,
        refreshProfile,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
