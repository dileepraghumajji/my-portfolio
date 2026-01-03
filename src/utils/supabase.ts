
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Check if we are in a browser environment to avoid build errors if env vars are missing during build time
  // but warn in console.
  if (typeof window !== 'undefined') {
    console.warn('Missing Supabase environment variables. Please check .env.local');
  }
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || ''
);
