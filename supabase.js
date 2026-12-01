import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ttnxvtwdtwnwvwnoutxv.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Xs9J6LOthSTwttwEzMRJ1w_3B1FNu-w';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export const BUCKET = 'elo-media';
