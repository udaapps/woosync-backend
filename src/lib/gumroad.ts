const GUMROAD_PRODUCT_ID = '7qMB_j59dRe-FUkB5SiSuQ==';
const LICENSE_CACHE_TTL_MS = 10 * 60 * 1000; // විනාඩි 10ක් cache කරයි
const licenseCache = new Map<string, { valid: boolean; expiresAt: number }>();

export const WOOSYNC_PRO_URL = 'https://wudara.gumroad.com/l/woosync-pro';

export async function verifyWooSyncLicense(licenseKey?: string): Promise<boolean> {
  const cleanKey = (licenseKey || '').trim();
  if (!cleanKey) return false;

  const cached = licenseCache.get(cleanKey);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.valid;
  }

  try {
    const form = new URLSearchParams({
      product_id: GUMROAD_PRODUCT_ID,
      license_key: cleanKey,
      increment_uses_count: 'false',
    });

    const res = await fetch('https://api.gumroad.com/v2/licenses/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
      cache: 'no-store',
    });

    if (!res.ok) {
      licenseCache.set(cleanKey, { valid: false, expiresAt: Date.now() + 60 * 1000 });
      return false;
    }

    const data = await res.json();
    const purchase = data?.purchase || {};
    const isValid =
      Boolean(data?.success) &&
      !purchase.refunded &&
      !purchase.chargebacked &&
      !(purchase.disputed && !purchase.dispute_won) &&
      !purchase.subscription_ended_at &&
      !purchase.subscription_failed_at;

    licenseCache.set(cleanKey, {
      valid: isValid,
      expiresAt: Date.now() + (isValid ? LICENSE_CACHE_TTL_MS : 60 * 1000),
    });

    return isValid;
  } catch (err) {
    console.error('Gumroad WooSync license verification error:', err);
    return false;
  }
}