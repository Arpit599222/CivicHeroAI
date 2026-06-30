import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';


export interface Profile {
  id: string;
  full_name: string | null;
  username: string | null;
  email: string | null;
  avatar_url: string | null;
  points: number;
  reports: number;
  verifications: number;
  badge: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Check if the username is unique in the profiles table.
 */
export async function isUsernameUnique(username: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('username')
      .eq('username', username)
      .maybeSingle();

    if (error) {
      console.error('Database error checking username uniqueness:', error);
      // We don't block the flow if it's a minor error, but let's treat it as taken to be safe
      // or return true if it's just PGRST116 (no rows returned, which is fine, but maybeSingle handles that)
      return false;
    }
    return !data;
  } catch (err) {
    console.error('Error in isUsernameUnique:', err);
    return false;
  }
}

/**
 * Signs up a new user using Supabase Auth (Email + Password),
 * and immediately inserts a matching row into the profiles table.
 */
export async function signUpUser(
  email: string,
  password: string,
  fullName: string,
  username: string
): Promise<User> {
  // 1. Client-side double check username uniqueness
  const isUnique = await isUsernameUnique(username);
  if (!isUnique) {
    throw new Error('Username is already taken.');
  }

  // 2. Sign up user using Supabase auth
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  if (!data.user) {
    throw new Error('Failed to create user session.');
  }

  // 3. Insert profile record using user's UUID
  const { error: profileError } = await supabase
    .from('profiles')
    .insert([
      {
        id: data.user.id,
        full_name: fullName,
        username: username,
        email: email,
      },
    ]);

  if (profileError) {
    console.error('Error creating profile for new user:', profileError);
    throw new Error(`Auth was successful, but profile creation failed: ${profileError.message}`);
  }

  return data.user;
}

/**
 * Logs in a user using Email and Password.
 */
export async function loginUser(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return data;
}

/**
 * Signs out the current user.
 */
export async function logoutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw error;
  }
}

/**
 * Retrieves the profile of a specific user.
 */
export async function getUserProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }

  return data;
}
