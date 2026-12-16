import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

function verifySignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(
    header.split(';').map((p) => {
      const [k, v] = p.split('=');
      return [k?.trim(), v?.trim()];
    })
  );
  const ts = parts.ts;
  const h1 = parts.h1;
  if (!ts || !h1) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${ts}:${rawBody}`).digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(h1), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const secret = process.env.PADDLE_WEBHOOK_SECRET || '';
  if (secret && !verifySignature(rawBody, req.headers.get('paddle-signature'), secret)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(rawBody);
  const eventType: string = event?.event_type || '';
  const data = event?.data || {};
  const email = (
    data?.custom_data?.email ||
    data?.customer?.email ||
    ''
  ).trim().toLowerCase();

  if (!email) {
    return NextResponse.json({ ok: true, ignored: 'no email' });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const isPro =
    eventType === 'subscription.activated' ||
    eventType === 'subscription.created' ||
    (eventType === 'subscription.updated' && data?.status === 'active');
  const isCanceled =
    eventType === 'subscription.canceled' ||
    (eventType === 'subscription.updated' && data?.status === 'canceled');

  if (isPro || isCanceled) {
    await supabase.from('woosync_users_quota').upsert(
      {
        email,
        plan: isPro ? 'pro' : 'free',
        paddle_customer_id: data?.customer_id || null,
        paddle_subscription_id: data?.id || null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'email' }
    );
  }

  return NextResponse.json({ ok: true });
}
