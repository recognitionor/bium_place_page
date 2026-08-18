export const supabaseConfig = {
  url:
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    'https://sxtixtyfrfkdrmmemqjb.supabase.co',
  publishableKey:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    'sb_publishable_xp6uy41dqyrteipq3pCG4g_Nkajn7gx',
} as const;
