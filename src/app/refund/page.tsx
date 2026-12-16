import Link from 'next/link';

export default function RefundPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-200">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">← Back to WooSync</Link>
      <h1 className="mt-4 text-3xl font-bold text-white">Refund Policy</h1>
      <p className="mt-2 text-sm text-slate-400">Last updated: December 16, 2026</p>

      <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-300">
        <p>
          We offer a <strong>14-day money-back guarantee</strong> on all WooSync Pro subscriptions.
        </p>
        <p>
          If you are not satisfied with WooSync Pro for any reason within 14 days of your initial
          purchase, email{' '}
          <a href="mailto:appwudara2026@gmail.com" className="text-emerald-400 underline">
            appwudara2026@gmail.com
          </a>{' '}
          with your order email or Paddle receipt number and we will issue a full refund.
        </p>
        <p>
          You can cancel your subscription at any time to prevent future billing.
        </p>
      </div>
    </main>
  );
}
