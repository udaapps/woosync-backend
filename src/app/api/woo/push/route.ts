import { NextResponse } from 'next/server';
import { checkAndConsumeQuota } from '../../../../lib/quota';
import { wooRequest } from '../../../../lib/woo';
import { verifyWooSyncLicense, WOOSYNC_PRO_URL } from '../../../../lib/gumroad';

interface ProductUpdateInput {
  id: number;
  sku?: string;
  name?: string;
  regular_price?: string;
  sale_price?: string;
  stock_status?: string;
  stock_quantity?: number | null;
  status?: string;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      email = '',
      storeUrl = '',
      consumerKey = '',
      consumerSecret = '',
      updates = [],
      licenseKey = '',
    } = body || {};

    if (!Array.isArray(updates) || updates.length === 0) {
      return NextResponse.json({ error: 'No product rows to push.' }, { status: 400 });
    }

    const isProLicense = await verifyWooSyncLicense(licenseKey);
    const quota = isProLicense
      ? { allowed: true, plan: 'pro' as const, used: 0, limit: 0 }
      : await checkAndConsumeQuota(email);

    if (!quota.allowed) {
      return NextResponse.json(
        {
          error: `Monthly free limit reached (${quota.used}/${quota.limit} syncs). Upgrade to WooSync Pro for unlimited 2-way syncs.`,
          upgradeUrl: WOOSYNC_PRO_URL,
          quota,
        },
        { status: 402 }
      );
    }

    const cleanUpdates = (updates as ProductUpdateInput[])
      .filter((u) => Number.isFinite(Number(u.id)) && Number(u.id) > 0)
      .map((u) => {
        const payload: Record<string, unknown> = { id: Number(u.id) };
        if (u.name !== undefined && String(u.name).trim() !== '') payload.name = String(u.name).trim();
        if (u.sku !== undefined) payload.sku = String(u.sku).trim();
        if (u.regular_price !== undefined) payload.regular_price = String(u.regular_price).trim();
        if (u.sale_price !== undefined) payload.sale_price = String(u.sale_price).trim();
        if (u.stock_status !== undefined && String(u.stock_status).trim() !== '') {
          payload.stock_status = String(u.stock_status).trim();
        }
        if (u.stock_quantity !== undefined && u.stock_quantity !== null && String(u.stock_quantity).trim() !== '') {
          payload.manage_stock = true;
          payload.stock_quantity = Number(u.stock_quantity);
        }
        if (u.status !== undefined && String(u.status).trim() !== '') {
          payload.status = String(u.status).trim();
        }
        return payload;
      });

    let updatedCount = 0;
    const chunkSize = 50;
    for (let i = 0; i < cleanUpdates.length; i += chunkSize) {
      const batch = cleanUpdates.slice(i, i + chunkSize);
      const res = await wooRequest<{ update?: unknown[] }>(
        storeUrl,
        consumerKey,
        consumerSecret,
        '/products/batch',
        {
          method: 'POST',
          body: JSON.stringify({ update: batch }),
        }
      );
      updatedCount += Array.isArray(res?.update) ? res.update.length : batch.length;
    }

    return NextResponse.json({ ok: true, updatedCount, quota });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected push error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}