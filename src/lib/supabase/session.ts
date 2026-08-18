const ACCESS_TOKEN_KEY = 'bium.supabase.access-token';
const REFRESH_TOKEN_KEY = 'bium.supabase.refresh-token';

export type SupabaseSession = {
  accessToken: string;
  refreshToken?: string;
};

export function getSupabaseAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function saveSupabaseSession(session: SupabaseSession): void {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, session.accessToken);
  if (session.refreshToken) {
    window.localStorage.setItem(REFRESH_TOKEN_KEY, session.refreshToken);
  } else {
    window.localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
}

export function clearSupabaseSession(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
}
