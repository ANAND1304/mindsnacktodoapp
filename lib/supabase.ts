import { createClient } from '@supabase/supabase-js';
import { AppState } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://supabase.com/dashboard/project/oqdlqowmhnugauhauolr';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xZGxxb3dtaG51Z2F1aGF1b2xyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NzU2NDgsImV4cCI6MjA3NzI1MTY0OH0.aHjsDwUs7tPK_6l3eJ2FbIoj_zlcFi1mTrAzHHISBtM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: undefined,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});
