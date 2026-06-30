import React, { createContext, useState, useEffect } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { signUpUser, loginUser, logoutUser, getUserProfile } from '../services/auth';
import type { Profile } from '../services/auth';


interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signUp: typeof signUpUser;
  login: typeof loginUser;
  logout: typeof logoutUser;
  refreshProfile: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchProfile = async (userId: string) => {
    try {
      const userProfile = await getUserProfile(userId);
      setProfile(userProfile);
    } catch (err) {
      console.error('Error fetching profile in AuthProvider:', err);
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const handleAuthChange = async (session: Session | null) => {
      if (!isMounted) return;
      if (session) {
        setUser(session.user);
        // Fetch the corresponding profile from profiles table
        const userProfile = await getUserProfile(session.user.id);
        if (isMounted) {
          setProfile(userProfile);
          setLoading(false);
        }
      } else {
        setUser(null);
        setProfile(null);
        setLoading(false);
      }
    };

    // Get initial session and trigger profile fetch
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (isMounted) {
        handleAuthChange(session);
      }
    }).catch(err => {
      console.error('Error getting initial session:', err);
      if (isMounted) setLoading(false);
    });

    // Listen to authentication state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (isMounted) {
        await handleAuthChange(session);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const value: AuthContextType = {
    user,
    profile,
    loading,
    signUp: signUpUser,
    login: loginUser,
    logout: logoutUser,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
