import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-200">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">← Back to WooSync</Link>
      <h1 className="mt-4 text-3xl font-bold text-white">Terms of Service</h1>
      <p className="mt-2 text-sm text-slate-400">Last updated: December 16, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-300">
        <p>
          By installing or using WooSync for Google Sheets (operated by UDA Apps), you agree to
          these Terms of Service.
        </p>
        <p>
          <strong>Service Description:</strong> WooSync connects your Google Sheet to your
          WooCommerce store via the WooCommerce REST API v3. You are responsible for verifying
          bulk updates before pushing them to a live store and maintaining backups of your store
          data.
        </p>
        <p>
          <strong>Billing &amp; Subscriptions:</strong> Paid subscriptions are processed by our
          Merchant of Record, Paddle.com. Subscriptions renew automatically unless canceled prior
          to the renewal date.
        </p>
        <p>
          <strong>Disclaimer:</strong> WooSync is provided &quot;as is&quot; without warranties of
          any kind. WooSync is an independent product and is not affiliated with Google LLC or
          Automattic Inc. (WooCommerce).
        </p>
        <p>
          <strong>Contact:</strong>{' '}
          <a href="mailto:appwudara2026@gmail.com" className="text-emerald-400 underline">
            appwudara2026@gmail.com
          </a>
        </p>
      </div>
    </main>
  );
}
