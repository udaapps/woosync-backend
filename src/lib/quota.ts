import { createClient } from '@supabase/supabase-js';

export const FREE_MONTHLY_LIMIT = 15;

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

function currentMonthKey(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export interface QuotaResult {
  allowed: boolean;
  plan: 'free' | 'pro';
  used: number;
  limit: number | null;
}

export async function checkAndConsumeQuota(rawEmail: string): Promise<QuotaResult> {
  const email = (rawEmail || '').trim().toLowerCase();
  const supabase = getSupabase();

  if (!supabase || !email) {
    return { allowed: true, plan: 'free', used: 0, limit: FREE_MONTHLY_LIMIT };
  }

  const monthKey = currentMonthKey();
  const { data } = await supabase
    .from('woosync_users_quota')
    .select('plan, syncs_used, month_key')
    .eq('email', email)
    .maybeSingle();

  const plan: 'free' | 'pro' = data?.plan === 'pro' ? 'pro' : 'free';
  const sameMonth = data?.month_key === monthKey;
  const currentUsed = sameMonth ? Number(data?.syncs_used || 0) : 0;

  if (plan === 'free' && currentUsed >= FREE_MONTHLY_LIMIT) {
    return { allowed: false, plan: 'free', used: currentUsed, limit: FREE_MONTHLY_LIMIT };
  }

  const nextUsed = currentUsed + 1;
  await supabase.from('woosync_users_quota').upsert(
    {
      email,
      plan,
      syncs_used: nextUsed,
      month_key: monthKey,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'email' }
  );

  return {
    allowed: true,
    plan,
    used: nextUsed,
    limit: plan === 'pro' ? null : FREE_MONTHLY_LIMIT,
  };
}
