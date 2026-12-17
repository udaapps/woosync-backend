import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | WooSync",
  description: "Terms of Service for WooSync Google Sheets Add-on.",
};

export default function TermsOfServicePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-slate-800">
      <h1 className="text-3xl font-bold text-slate-900">Terms of Service – WooSync</h1>
      <p className="mt-2 text-sm text-slate-500">Effective Date: December 17, 2026</p>

      <p className="mt-6 leading-relaxed">
        By installing or using the WooSync Google Sheets™ Add-on, you agree to these Terms of Service.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">1. Service Description</h2>
      <p className="mt-3 leading-relaxed">
        WooSync provides tools to synchronize product, inventory, and order data between your WooCommerce store and
        Google Sheets via the WooCommerce REST API.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">2. User Responsibilities</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">
        <li>You are responsible for keeping your WooCommerce REST API keys secure.</li>
        <li>
          You should maintain regular backups of your WooCommerce store before performing bulk price, stock, or order
          updates from Google Sheets.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">3. Billing &amp; Subscriptions</h2>
      <p className="mt-3 leading-relaxed">
        Paid plans and subscriptions are processed securely by our Merchant of Record, Paddle. You may cancel your
        subscription at any time before the next billing cycle.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">4. Limitation of Liability</h2>
      <p className="mt-3 leading-relaxed">
        WooSync is provided &quot;as is&quot; without warranties of any kind. We are not liable for any indirect,
        incidental, or consequential damages resulting from data sync errors, misconfigured sheets, or third-party API
        downtime.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">5. Contact</h2>
      <p className="mt-3 leading-relaxed">
        For questions about these Terms, please visit our{" "}
        <a href="/support" className="text-purple-700 underline">
          Support page
        </a>
        .
      </p>
    </main>
  );
}