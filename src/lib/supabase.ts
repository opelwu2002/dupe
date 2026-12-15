import { createClient } from '@supabase/supabase-js';

// 強制修正先前誤植的網址，確保連線 100% 指向正確的 ybijdltydxgcmbbjyyhh
const rawUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim().replace(/^["']|["']$/g, '');
export const SUPABASE_URL =
  !rawUrl || rawUrl.includes('ybijdldtyxdgcmbbjyhh') || rawUrl.includes('placeholder') || rawUrl.includes('your-project')
    ? 'https://ybijdltydxgcmbbjyyhh.supabase.co'
    : rawUrl;

// Anon/publishable key is designed to be public in the browser; RLS guards data.
// The service/secret key lives only in src/lib/supabaseAdmin.ts (server-only).
export const SUPABASE_ANON_KEY =
  (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim().replace(/^["']|["']$/g, '') ||
  'sb_publishable_opDEKmml_hPeSQi0XHJR5w_UmwUUT1K';

// 向下相容舊版匯出名稱
export const supabaseUrl = SUPABASE_URL;
export const supabaseAnonKey = SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
