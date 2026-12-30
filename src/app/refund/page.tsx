import Link from 'next/link';

export default function RefundPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-200">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">
        ← Back to WooSync
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-white">Refund Policy</h1>
      <p className="mt-2 text-sm text-slate-400">Last updated: December 30, 2026</p>

      <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-300">
        <p>
          We offer a <strong>14-day money-back guarantee</strong> on all WooSync Pro subscriptions
          for Google Sheets™.
        </p>
        <p>
          If you are not satisfied with WooSync Pro for any reason within 14 days of your initial
          purchase, email{' '}
          <a
            href="mailto:support@resumeclimbai.com?subject=WooSync%20Refund%20Request"
            className="text-emerald-400 underline"
          >
            support@resumeclimbai.com
          </a>{' '}
          or{' '}
          <a
            href="mailto:appwudara2026@gmail.com?subject=WooSync%20Refund%20Request"
            className="text-emerald-400 underline"
          >
            appwudara2026@gmail.com
          </a>{' '}
          with your order email and Gumroad receipt number or License Key, and we will issue a full
          refund. Approved refunds are typically processed back to your original payment method
          within 5–10 business days.
        </p>
        <p>
          You can cancel your subscription at any time via the <strong>Manage Membership</strong>{' '}
          link in your Gumroad receipt email or by contacting support. Your Pro access remains
          active until the end of your current billing period.
        </p>
      </div>
    </main>
  );
}