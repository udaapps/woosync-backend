import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | WooSync",
  description:
    "Privacy Policy for WooSync — No-Plugin 2-Way WooCommerce Sync for Google Sheets by UDA Apps.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800 py-12 px-6 antialiased">
      <article className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline transition-colors"
          >
            ← Back to WooSync
          </Link>
        </div>

        <header className="border-b border-slate-200 pb-6 mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Last updated: December 24, 2026
          </p>
        </header>

        <div className="space-y-10 leading-relaxed text-[15px] sm:text-base">
          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">
              1. Data We Collect &amp; How We Use It
            </h2>
            <p>
              WooSync (operated by UDA Apps) collects and processes only the
              minimum data required to provide 2-way WooCommerce synchronization
              inside Google Sheets™:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-slate-700">
              <li>
                <strong className="font-semibold text-slate-900">
                  Google Account Email Address:
                </strong>{" "}
                Collected solely to identify your account, track your monthly
                sync quota, and verify Pro subscription status.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  Active Google Spreadsheet Data:
                </strong>{" "}
                Accessed strictly within the active spreadsheet you explicitly
                open (
                <code className="text-sm bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                  spreadsheets.currentonly
                </code>
                ) to read and write WooCommerce products, inventory, and order
                rows during sync operations initiated by you.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  WooCommerce Store Credentials:
                </strong>{" "}
                Your WooCommerce Store URL, Consumer Key, and Consumer Secret
                are stored exclusively inside your own Google Spreadsheet
                Document Properties and transmitted over HTTPS solely to proxy
                your requested WooCommerce REST API calls. We do not store your
                WooCommerce credentials or your store&apos;s product/order data
                on our servers.
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">
              2. Data Protection &amp; Security Mechanisms
            </h2>
            <p>
              We implement technical and organizational safeguards to protect
              sensitive Google user data and store credentials:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-slate-700">
              <li>
                <strong className="font-semibold text-slate-900">
                  Encryption in Transit:
                </strong>{" "}
                All communication between Google Sheets™, Google Apps Script,
                our sync proxy, and your WooCommerce store is encrypted in
                transit using HTTPS (TLS 1.2+).
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  Isolated Storage &amp; Access Controls:
                </strong>{" "}
                Your WooCommerce credentials remain isolated inside
                Google&apos;s managed Spreadsheet Document Properties, protected
                by Google&apos;s infrastructure security and account-level
                access controls. Minimal account quota and subscription records
                (email address and monthly sync count) are stored in an
                encrypted cloud database with strict role-based access controls
                restricted solely to the service owner.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  Zero Persistent Storage of Sync Payloads:
                </strong>{" "}
                Google Sheets™ cell values and WooCommerce product/order
                payloads are processed transiently in memory only for the
                duration of an active sync request and are never logged or
                persisted on external servers.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  Least-Privilege OAuth Scopes:
                </strong>{" "}
                WooSync requests only the minimum scopes necessary to operate:{" "}
                <code className="text-sm bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                  spreadsheets.currentonly
                </code>{" "}
                (read/write active spreadsheet),{" "}
                <code className="text-sm bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                  script.container.ui
                </code>{" "}
                (render the WooSync sidebar interface),{" "}
                <code className="text-sm bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                  script.external_request
                </code>{" "}
                (connect to your WooCommerce REST API), and{" "}
                <code className="text-sm bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                  userinfo.email
                </code>{" "}
                (identify your account email for quota and subscription status).
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">
              3. Data Sharing, Transfer &amp; Disclosure
            </h2>
            <p>
              We do <strong className="font-semibold text-slate-900">not</strong>{" "}
              sell, rent, trade, or share Google user data with any third
              parties, advertisers, or data brokers. Google user data is
              transferred or disclosed only in the following limited
              circumstances strictly necessary to operate the service:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-slate-700">
              <li>
                <strong className="font-semibold text-slate-900">
                  Your Configured WooCommerce Store (User-Initiated Transfer):
                </strong>{" "}
                When you explicitly initiate a sync action in Google Sheets™,
                selected spreadsheet row data (such as product names, SKUs,
                prices, stock quantities, or order statuses) is transmitted over
                HTTPS directly to the specific WooCommerce store REST API
                endpoint configured by you in the WooSync sidebar.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  Cloud Infrastructure Providers:
                </strong>{" "}
                Our backend uses trusted cloud hosting and database
                infrastructure providers (such as Vercel and our encrypted cloud
                database provider) solely to route HTTPS sync requests in
                volatile memory and store minimal account quota records (your
                Google account email address and monthly sync count). These
                service providers are bound by strict confidentiality and data
                security obligations and are prohibited from using data for any
                other purpose.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  Legal Requirements:
                </strong>{" "}
                We may disclose limited account information only if required to
                do so by applicable law, court order, or valid governmental
                request, or to protect the rights, property, or safety of UDA
                Apps and our users.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">
              4. Data Retention &amp; Deletion
            </h2>
            <ul className="list-disc pl-6 space-y-2.5 text-slate-700">
              <li>
                <strong className="font-semibold text-slate-900">
                  Google Spreadsheet &amp; Store Data:
                </strong>{" "}
                Not retained. All synced spreadsheet and WooCommerce data is
                processed transiently in memory and discarded immediately when
                each sync completes.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  WooCommerce Credentials:
                </strong>{" "}
                Retained inside your own Google Spreadsheet Document Properties
                only until you clear them in the WooSync sidebar or delete the
                spreadsheet.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  Account Email &amp; Quota Records:
                </strong>{" "}
                Retained only while your account remains active to enforce
                free-tier quotas and maintain Pro subscription access, and
                permanently deleted upon request.
              </li>
            </ul>

            <p className="pt-2">
              You can revoke access or delete your data at any time using any of
              the following methods:
            </p>
            <ol className="list-decimal pl-6 space-y-2.5 text-slate-700">
              <li>
                <strong className="font-semibold text-slate-900">
                  Revoke Google Access:
                </strong>{" "}
                Remove WooSync&apos;s permissions at any time from your{" "}
                <a
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Google Account Permissions
                </a>{" "}
                page.
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  Uninstall &amp; Clear Credentials:
                </strong>{" "}
                Clear your saved store credentials in the WooSync sidebar and
                uninstall the add-on via Google Sheets™ (
                <em className="italic">
                  Extensions → Add-ons → Manage add-ons
                </em>
                ).
              </li>
              <li>
                <strong className="font-semibold text-slate-900">
                  Direct Deletion Request:
                </strong>{" "}
                Email{" "}
                <a
                  href="mailto:appwudara2026@gmail.com"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  appwudara2026@gmail.com
                </a>{" "}
                to request permanent deletion of your account email and
                quota/subscription records. Verified deletion requests are
                completed within 30 days.
              </li>
            </ol>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">
              5. Google API Services User Data Policy &amp; AI/ML Disclosure
            </h2>
            <p className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-slate-800">
              WooSync&apos;s use and transfer to any other app of information
              received from Google APIs will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800 font-medium"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
            <p>
              We never sell Google user data, never use it for advertising, and
              do <strong className="font-semibold text-slate-900">not</strong>{" "}
              use Google Workspace API data to develop, improve, or train
              generalized artificial intelligence (AI) or machine learning (ML)
              models.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3 border-t border-slate-200 pt-8">
            <h2 className="text-xl font-semibold text-slate-900">6. Contact</h2>
            <p>
              For privacy questions or data deletion requests, contact UDA Apps
              at{" "}
              <a
                href="mailto:appwudara2026@gmail.com"
                className="text-blue-600 underline hover:text-blue-800"
              >
                appwudara2026@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}