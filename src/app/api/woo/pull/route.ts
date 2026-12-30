import { NextResponse } from 'next/server';
import { checkAndConsumeQuota } from '../../../../lib/quota';
import { wooRequest } from '../../../../lib/woo';
import { verifyWooSyncLicense, WOOSYNC_PRO_URL } from '../../../../lib/gumroad';

interface WooProduct {
  id: number;
  sku?: string;
  name?: string;
  regular_price?: string;
  sale_price?: string;
  stock_status?: string;
  stock_quantity?: number | null;
  status?: string;
  type?: string;
  permalink?: string;
}

interface WooOrder {
  id: number;
  date_created?: string;
  status?: string;
  total?: string;
  currency?: string;
  payment_method_title?: string;
  billing?: { first_name?: string; last_name?: string; email?: string };
  line_items?: Array<{ quantity?: number }>;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      email = '',
      storeUrl = '',
      consumerKey = '',
      consumerSecret = '',
      resource = 'products',
      page = 1,
      perPage = 100,
      testOnly = false,
      licenseKey = '',
    } = body || {};

    if (testOnly) {
      await wooRequest<WooProduct[]>(
        storeUrl,
        consumerKey,
        consumerSecret,
        '/products?per_page=1'
      );
      return NextResponse.json({ ok: true, message: 'Connected to WooCommerce store!' });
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

    const safePerPage = Math.min(Math.max(Number(perPage) || 100, 1), 100);
    const safePage = Math.max(Number(page) || 1, 1);

    if (resource === 'orders') {
      const orders = await wooRequest<WooOrder[]>(
        storeUrl,
        consumerKey,
        consumerSecret,
        `/orders?per_page=${safePerPage}&page=${safePage}`
      );
      const headers = [
        'Order ID',
        'Date',
        'Status',
        'Customer',
        'Email',
        'Total',
        'Currency',
        'Items',
        'Payment Method',
      ];
      const rows = orders.map((o) => {
        const name = `${o.billing?.first_name || ''} ${o.billing?.last_name || ''}`.trim();
        const itemCount = (o.line_items || []).reduce(
          (sum, item) => sum + Number(item.quantity || 0),
          0
        );
        return [
          o.id,
          o.date_created || '',
          o.status || '',
          name,
          o.billing?.email || '',
          o.total || '0',
          o.currency || '',
          itemCount,
          o.payment_method_title || '',
        ];
      });
      return NextResponse.json({ ok: true, resource: 'orders', headers, rows, count: rows.length, quota });
    }

    const products = await wooRequest<WooProduct[]>(
      storeUrl,
      consumerKey,
      consumerSecret,
      `/products?per_page=${safePerPage}&page=${safePage}`
    );
    const headers = [
      'Product ID',
      'SKU',
      'Name',
      'Regular Price',
      'Sale Price',
      'Stock Status',
      'Stock Qty',
      'Status',
      'Type',
      'Permalink',
    ];
    const rows = products.map((p) => [
      p.id,
      p.sku || '',
      p.name || '',
      p.regular_price ?? '',
      p.sale_price ?? '',
      p.stock_status || 'instock',
      p.stock_quantity ?? '',
      p.status || 'publish',
      p.type || 'simple',
      p.permalink || '',
    ]);

    return NextResponse.json({ ok: true, resource: 'products', headers, rows, count: rows.length, quota });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}