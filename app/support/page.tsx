import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support | WooSync",
  description: "Get help and technical support for WooSync Google Sheets Add-on.",
};

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-slate-800">
      <h1 className="text-3xl font-bold text-slate-900">WooSync Support</h1>
      <p className="mt-4 leading-relaxed">
        Need help connecting your WooCommerce store, configuring REST API keys, or managing your WooSync license?
        We&apos;re here to help.
      </p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-lg font-semibold text-slate-900">Contact Us</h2>
        <p className="mt-2 text-slate-700">
          <strong>Email:</strong>{" "}
          <a href="mailto:your-email@gmail.com" className="text-purple-700 underline">
            your-email@gmail.com
          </a>
        </p>
        <p className="mt-1 text-sm text-slate-500">Typical response time: Within 24–48 business hours.</p>
      </div>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Quick Setup Checklist</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6">
        <li>In WordPress, go to <strong>WooCommerce → Settings → Advanced → REST API</strong>.</li>
        <li>Click <strong>Add key</strong>, set permissions to <strong>Read/Write</strong>, and generate your keys.</li>
        <li>Open your Google Sheet, launch <strong>Extensions → WooSync</strong>, and paste your Store URL, Consumer Key, and Consumer Secret.</li>
      </ol>
    </main>
  );
}