import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isConfigured = Boolean(url && anonKey);

if (!isConfigured) {
  console.warn('Supabase is not configured. Copy .env.example to .env and fill in your keys.');
}

export const supabase = createClient(url ?? 'http://localhost', anonKey ?? 'missing-key');

export const PHOTO_BUCKET = 'photos';
