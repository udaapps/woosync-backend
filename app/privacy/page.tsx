import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | WooSync",
  description: "Privacy Policy for WooSync Google Sheets Add-on.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-slate-800">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy – WooSync</h1>
      <p className="mt-2 text-sm text-slate-500">Effective Date: December 17, 2026</p>

      <p className="mt-6 leading-relaxed">
        WooSync (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is a Google Sheets™ Add-on that connects your
        WooCommerce store with Google Sheets to sync products, inventory, and orders. This Privacy Policy explains how
        we collect, use, and protect your information.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">1. Information We Access</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">
        <li>
          <strong>Google Sheets Data:</strong> WooSync only accesses the active spreadsheet where you open and run the
          add-on (<code>spreadsheets.currentonly</code>) to read and write synced WooCommerce rows.
        </li>
        <li>
          <strong>Google Account Info:</strong> We access your basic email address and profile to verify your account,
          manage licenses, and provide support.
        </li>
        <li>
          <strong>WooCommerce Store Credentials:</strong> Your store URL and WooCommerce REST API keys are used solely
          to communicate with your store on your behalf.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">2. Google API Services User Data Policy (Limited Use)</h2>
      <p className="mt-3 leading-relaxed">
        WooSync&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-700 underline"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. We do not sell, rent, or use your Google user data for advertising,
        marketing, or AI/ML model training.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">3. Data Storage &amp; Security</h2>
      <p className="mt-3 leading-relaxed">
        All communications between Google Sheets, WooSync, and your WooCommerce store are encrypted in transit via
        HTTPS. We retain only the minimal account and license records needed to operate the service.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">4. Revoking Access &amp; Data Deletion</h2>
      <p className="mt-3 leading-relaxed">
        You can revoke WooSync&apos;s access to your Google account at any time via your{" "}
        <a
          href="https://myaccount.google.com/permissions"
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-700 underline"
        >
          Google Account Permissions
        </a>{" "}
        page. To request deletion of your stored license or account data, please contact us via our{" "}
        <a href="/support" className="text-purple-700 underline">
          Support page
        </a>
        .
      </p>
    </main>
  );
}