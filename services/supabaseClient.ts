import { createClient, SupabaseClient } from '@supabase/supabase-js';

// IMPORTANT: Replace with your Supabase project URL and anon key.
// You can get these from your Supabase project settings > API.
// Fix: Explicitly type as a string to prevent TypeScript from inferring a literal type,
// which causes a type overlap error in the comparison on line 9.
const supabaseUrl: string = 'https://yfdurkcfjtlqtazhgpmw.supabase.co';
// Fix: Explicitly type as a string to prevent TypeScript from inferring a literal type,
// which causes a type overlap error in the comparison on line 9.
const supabaseAnonKey: string = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlmZHVya2NmanRscXRhemhncG13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5NTk1NzAsImV4cCI6MjA3ODUzNTU3MH0.TZhh5JwzLWno4MPnXOqM5Q-kh7OtVA6oUTJq-oT_akg';

export const isSupabaseConfigured =
  supabaseUrl !== 'YOUR_SUPABASE_URL' && supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY';

// Conditionally create the client only if the configuration is provided.
// This prevents the app from crashing on start if keys are missing.
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
