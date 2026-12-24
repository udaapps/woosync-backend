import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <main className="mx-auto max-w-3xl px-6 py-16">
        <Link href="/" className="text-sm text-emerald-400 hover:underline">
          ← Back to WooSync
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-white">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-400">Last updated: December 24, 2026</p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-lg font-semibold text-white">
              1. Data We Collect &amp; How We Use It
            </h2>
            <p className="mt-2">
              WooSync (operated by UDA Apps) collects and processes only the minimum data required
              to provide 2-way WooCommerce synchronization inside Google Sheets™:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">Google Account Email Address:</strong> Collected
                solely to identify your account, track your monthly sync quota, and verify Pro
                subscription status.
              </li>
              <li>
                <strong className="text-white">Active Google Spreadsheet Data:</strong> Accessed
                strictly within the active spreadsheet you explicitly open (
                <code className="rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300">
                  spreadsheets.currentonly
                </code>
                ) to read and write WooCommerce products, inventory, and order rows during sync
                operations initiated by you.
              </li>
              <li>
                <strong className="text-white">WooCommerce Store Credentials:</strong> Your
                WooCommerce Store URL, Consumer Key, and Consumer Secret are stored exclusively
                inside your own Google Spreadsheet Document Properties and transmitted over HTTPS
                solely to proxy your requested WooCommerce REST API calls. We do not store your
                WooCommerce credentials or your store&apos;s product/order data on our servers.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              2. Data Protection &amp; Security Mechanisms
            </h2>
            <p className="mt-2">
              We implement technical and organizational safeguards to protect sensitive Google user
              data and store credentials:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">Encryption in Transit:</strong> All communication
                between Google Sheets™, Google Apps Script, our sync proxy, and your WooCommerce
                store is encrypted in transit using HTTPS (TLS 1.2+).
              </li>
              <li>
                <strong className="text-white">Isolated Storage &amp; Access Controls:</strong>{' '}
                Your WooCommerce credentials remain isolated inside Google&apos;s managed
                Spreadsheet Document Properties, protected by Google&apos;s infrastructure security
                and account-level access controls. Minimal account quota and subscription records
                (email address and monthly sync count) are stored in an encrypted cloud database
                with strict role-based access controls restricted solely to the service owner.
              </li>
              <li>
                <strong className="text-white">Zero Persistent Storage of Sync Payloads:</strong>{' '}
                Google Sheets™ cell values and WooCommerce product/order payloads are processed
                transiently in memory only for the duration of an active sync request and are never
                logged or persisted on external servers.
              </li>
              <li>
                <strong className="text-white">Least-Privilege OAuth Scopes:</strong> WooSync
                requests only the minimum scopes necessary to operate:{' '}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300">
                  spreadsheets.currentonly
                </code>{' '}
                (read/write active spreadsheet),{' '}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300">
                  script.container.ui
                </code>{' '}
                (render the WooSync sidebar interface), and{' '}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300">
                  script.external_request
                </code>{' '}
                (connect to your WooCommerce REST API).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              3. Data Sharing, Transfer &amp; Disclosure
            </h2>
            <p className="mt-2">
              We do <strong className="text-white">not</strong> sell, rent, trade, or share Google
              user data with any third parties, advertisers, or data brokers. Google user data is
              transferred or disclosed only in the following limited circumstances strictly
              necessary to operate the service:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">
                  Your Configured WooCommerce Store (User-Initiated Transfer):
                </strong>{' '}
                When you explicitly initiate a sync action in Google Sheets™, selected spreadsheet
                row data (such as product names, SKUs, prices, stock quantities, or order statuses)
                is transmitted over HTTPS directly to the specific WooCommerce store REST API
                endpoint configured by you in the WooSync sidebar.
              </li>
              <li>
                <strong className="text-white">Cloud Infrastructure Providers:</strong> Our backend
                uses trusted cloud hosting and database infrastructure providers (such as Vercel and
                our encrypted cloud database provider) solely to route HTTPS sync requests in
                volatile memory and store minimal account quota records (your Google account email
                address and monthly sync count). These service providers are bound by strict
                confidentiality and data security obligations and are prohibited from using data for
                any other purpose.
              </li>
              <li>
                <strong className="text-white">Legal Requirements:</strong> We may disclose limited
                account information only if required to do so by applicable law, court order, or
                valid governmental request, or to protect the rights, property, or safety of UDA
                Apps and our users.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">4. Data Retention &amp; Deletion</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">Google Spreadsheet &amp; Store Data:</strong> Not
                retained. All synced spreadsheet and WooCommerce data is processed transiently in
                memory and discarded immediately when each sync completes.
              </li>
              <li>
                <strong className="text-white">WooCommerce Credentials:</strong> Retained inside
                your own Google Spreadsheet Document Properties only until you clear them in the
                WooSync sidebar or delete the spreadsheet.
              </li>
              <li>
                <strong className="text-white">Account Email &amp; Quota Records:</strong> Retained
                only while your account remains active to enforce free-tier quotas and maintain Pro
                subscription access, and permanently deleted upon request.
              </li>
            </ul>
            <p className="mt-3">
              You can revoke access or delete your data at any time using any of the following
              methods:
            </p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Revoke Google Access:</strong> Remove
                WooSync&apos;s permissions at any time from your{' '}
                <a
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 underline"
                >
                  Google Account Permissions
                </a>{' '}
                page.
              </li>
              <li>
                <strong className="text-white">Uninstall &amp; Clear Credentials:</strong> Clear
                your saved store credentials in the WooSync sidebar and uninstall the add-on via
                Google Sheets™ (<em>Extensions → Add-ons → Manage add-ons</em>).
              </li>
              <li>
                <strong className="text-white">Direct Deletion Request:</strong> Email{' '}
                <a href="mailto:appwudara2026@gmail.com" className="text-emerald-400 underline">
                  appwudara2026@gmail.com
                </a>{' '}
                to request permanent deletion of your account email and quota/subscription records.
                Verified deletion requests are completed within 30 days.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              5. Google API Services User Data Policy &amp; AI/ML Disclosure
            </h2>
            <p className="mt-2">
              WooSync&apos;s use and transfer to any other app of information received from Google
              APIs will adhere to the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noreferrer"
                className="text-emerald-400 underline"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
            <p className="mt-2">
              We never sell Google user data, never use it for advertising, and do{' '}
              <strong className="text-white">not</strong> use Google Workspace API data to develop,
              improve, or train generalized artificial intelligence (AI) or machine learning (ML)
              models.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">6. Contact</h2>
            <p className="mt-2">
              For privacy questions or data deletion requests, contact UDA Apps at{' '}
              <a href="mailto:appwudara2026@gmail.com" className="text-emerald-400 underline">
                appwudara2026@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}