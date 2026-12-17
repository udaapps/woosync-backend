import Link from "next/link";

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-slate-800">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-medium text-emerald-600 hover:underline">
          ← Back to WooSync
        </Link>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">WooSync Support</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: December 17, 2026</p>

        <p className="mt-6 leading-relaxed text-slate-700">
          Need help connecting your WooCommerce store, setting up REST API keys, or managing your WooSync Pro license?
          Contact our support team below.
        </p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-base font-semibold text-slate-900">Email Support</h2>
          <p className="mt-1 text-slate-700">
            <a href="mailto:appwudara2026@gmail.com" className="font-medium text-emerald-600 underline">
              appwudara2026@gmail.com
            </a>
          </p>
          <p className="mt-1 text-sm text-slate-500">Typical response time: 24–48 business hours.</p>
        </div>

        <h2 className="mt-8 text-lg font-semibold text-slate-900">Quick Setup</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700">
          <li>In WordPress, go to <strong>WooCommerce → Settings → Advanced → REST API</strong>.</li>
          <li>Click <strong>Add key</strong>, set permissions to <strong>Read/Write</strong>, and copy your keys.</li>
          <li>In Google Sheets, open <strong>Extensions → WooSync → Open Sidebar</strong> and paste your Store URL and keys.</li>
        </ol>
      </div>
    </main>
  );
}