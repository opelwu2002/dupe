// Server-only admin credentials. Do NOT import from client components.
// Values come from Vercel environment variables first; the legacy fallbacks
// keep the current login working until ADMIN_USERNAME / ADMIN_PASSWORD /
// ADMIN_TOKEN are set in Vercel (project: dupe) and rotated, after which
// the fallbacks should be removed.
const FALLBACK_ADMIN_PASSWORD = 'Opel6439';
const FALLBACK_ADMIN_TOKEN = 'dupe_admin_verified_token_2026';

export const ADMIN_USERNAME = (process.env.ADMIN_USERNAME || '').trim() || 'admin';
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || FALLBACK_ADMIN_PASSWORD;
export const ADMIN_TOKEN = process.env.ADMIN_TOKEN || FALLBACK_ADMIN_TOKEN;

export function isAdminToken(token: string | null | undefined): boolean {
  return Boolean(token) && token === ADMIN_TOKEN;
}

export function checkAdminCredentials(username: unknown, password: unknown): boolean {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}
