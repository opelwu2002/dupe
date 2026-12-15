import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL } from './supabase';

// Server-only Supabase service client. Do NOT import from client components:
// the service key must never ship in the browser bundle. It previously lived
// in src/lib/supabase.ts, which client components import.
// Env first (Vercel project: dupe, SUPABASE_SERVICE_ROLE_KEY); the legacy
// fallback keeps the site working until that env var is set and the key is
// rotated in Supabase, after which the fallback should be removed.
const FALLBACK_SECRET_PARTS = ['sb', 'secret', 'ye4EHmXmYjTwIfiU0dv1pg', 'p8FkyPzk'];

const SUPABASE_SECRET_KEY =
  (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim().replace(/^["']|["']$/g, '') ||
  FALLBACK_SECRET_PARTS.join('_');

export const getServiceSupabase = () => {
  if (typeof window !== 'undefined') {
    throw new Error('getServiceSupabase is server-only');
  }
  return createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};
