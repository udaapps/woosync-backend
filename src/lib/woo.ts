export function normalizeStoreUrl(raw: string): string {
  const trimmed = (raw || '').trim().replace(/\/+$/, '');
  if (!trimmed) throw new Error('Store URL is required.');
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const parsed = new URL(withProto);
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.startsWith('10.') ||
    host.startsWith('192.168.') ||
    host.endsWith('.local')
  ) {
    throw new Error('Please enter a public WooCommerce store URL.');
  }
  return `${parsed.protocol}//${parsed.host}${parsed.pathname.replace(/\/+$/, '')}`;
}

export async function wooRequest<T>(
  storeUrl: string,
  consumerKey: string,
  consumerSecret: string,
  endpoint: string,
  init?: RequestInit
): Promise<T> {
  const base = normalizeStoreUrl(storeUrl);
  const ck = (consumerKey || '').trim();
  const cs = (consumerSecret || '').trim();
  if (!ck || !cs) {
    throw new Error('WooCommerce Consumer Key and Consumer Secret are required.');
  }

  const auth = Buffer.from(`${ck}:${cs}`).toString('base64');
  const url = `${base}/wp-json/wc/v3${endpoint}`;

  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(init?.headers || {}),
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    let detail = '';
    try {
      const errJson = (await res.json()) as { message?: string };
      detail = errJson?.message || '';
    } catch {
      detail = await res.text();
    }
    if (res.status === 401 || res.status === 403) {
      throw new Error(
        `WooCommerce auth failed (${res.status}). Check your Consumer Key, Secret, and Read/Write permissions. ${detail}`
      );
    }
    if (res.status === 404) {
      throw new Error(
        'WooCommerce REST API not found (404). Make sure WooCommerce is active and WordPress Permalinks are not set to "Plain".'
      );
    }
    throw new Error(`WooCommerce API error (${res.status}): ${detail.slice(0, 200)}`);
  }

  return (await res.json()) as T;
}
