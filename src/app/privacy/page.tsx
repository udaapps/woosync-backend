import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-200">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">← Back to WooSync</Link>
      <h1 className="mt-4 text-3xl font-bold text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-400">Last updated: December 16, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-300">
        <section>
          <h2 className="text-lg font-semibold text-white">1. Data We Collect</h2>
          <p className="mt-2">
            WooSync (operated by UDA Apps) collects only your Google account email address to track
            monthly sync quota and Pro subscription status. Your WooCommerce Store URL, Consumer
            Key, and Consumer Secret are stored exclusively inside your own Google Spreadsheet
            Document Properties and are transmitted over HTTPS solely to proxy your requested
            WooCommerce REST API calls; we do not store your WooCommerce credentials or store
            product/order data on our servers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">
            2. Google API Services User Data Policy (Limited Use)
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
            , including the Limited Use requirements. WooSync requests only the minimum
            spreadsheet-level scope (<code>spreadsheets.currentonly</code>) required to read and
            write data in the active spreadsheet you explicitly open. We never sell user data or
            use it for advertising or AI/ML model training.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">3. Data Deletion &amp; Contact</h2>
          <p className="mt-2">
            You may request deletion of your account email and quota record at any time by emailing{' '}
            <a href="mailto:appwudara2026@gmail.com" className="text-emerald-400 underline">
              appwudara2026@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
