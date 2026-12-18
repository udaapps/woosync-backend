import Link from 'next/link';

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-200">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">
        ← Back to WooSync
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-white">WooSync Support</h1>
      <p className="mt-2 text-sm text-slate-400">
        Need help connecting your WooCommerce store to Google Sheets™? Contact our team anytime.
      </p>

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/70 p-6">
        <h2 className="text-lg font-semibold text-white">Contact Support</h2>
        <p className="mt-2 text-sm text-slate-300">
          Email:{' '}
          <a
            href="mailto:appwudara2026@gmail.com?subject=WooSync%20Support"
            className="font-semibold text-emerald-400 underline"
          >
            appwudara2026@gmail.com
          </a>
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Typical response time: within 24 hours (Monday–Friday).
        </p>
      </div>

      <div className="mt-8 space-y-4 text-sm text-slate-300">
        <h2 className="text-lg font-semibold text-white">Quick Setup Guide</h2>
        <p>
          <strong>1. Create WooCommerce REST API Keys:</strong> In WordPress Admin, go to
          WooCommerce → Settings → Advanced → REST API → Add Key, set Permissions to{' '}
          <strong>Read/Write</strong>, and copy your Consumer Key (<code>ck_...</code>) and
          Consumer Secret (<code>cs_...</code>).
        </p>
        <p>
          <strong>2. 404 API Error?</strong> Ensure WordPress Permalinks are not set to
          &quot;Plain&quot; (Settings → Permalinks → Post name).
        </p>
        <p>
          <strong>3. Billing &amp; refunds:</strong> Email us with your Google account email and
          Paddle receipt number for priority assistance or a 14-day refund.
        </p>
      </div>
    </main>
  );
}
