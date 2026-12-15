import { supabase } from './supabase';

// Headers for /api/system calls that need authentication: the admin token
// (when signed in to the admin console) and/or the signed-in member's
// Supabase session token. The server checks admin rights / ownership.
export async function getSystemAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  try {
    const adminToken = sessionStorage.getItem('dupe_admin_token');
    if (adminToken) headers['x-admin-token'] = adminToken;
  } catch {
    // sessionStorage unavailable; member token below may still apply
  }
  try {
    const { data } = await supabase.auth.getSession();
    const accessToken = data.session?.access_token;
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  } catch {
    // no member session
  }
  return headers;
}
