import Link from 'next/link';

const GUMROAD_PRO_URL = 'https://wudara.gumroad.com/l/woosync-pro';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950 font-black">
              W
            </span>
            <span>WooSync</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-slate-300">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <a
              href={GUMROAD_PRO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Get Pro
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <div className="mb-4 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-medium text-emerald-300">
          Google Sheets™ Add-on • Zero WordPress Plugins • REST API v3
        </div>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          2-Way WooCommerce Sync Directly Inside Google Sheets™
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
          Pull your WooCommerce products and orders into a clean spreadsheet, bulk-edit prices,
          sale prices, SKUs, and stock levels, and push changes back to your store in one click —
          without installing bloated WordPress plugins.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#pricing"
            className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Start Free (15 Syncs/mo)
          </a>
          <a
            href="#features"
            className="rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500"
          >
            How It Works
          </a>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h3 className="text-lg font-bold text-white">No WordPress Plugin</h3>
            <p className="mt-2 text-sm text-slate-400">
              Connects directly via native WooCommerce REST API v3 keys. Keep your WordPress site
              fast, clean, and conflict-free.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h3 className="text-lg font-bold text-white">2-Way Bulk Price &amp; Stock Push</h3>
            <p className="mt-2 text-sm text-slate-400">
              Use Google Sheets™ formulas to adjust prices or inventory across dozens of products,
              then batch-push updates straight to WooCommerce.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h3 className="text-lg font-bold text-white">Privacy-First &amp; Minimal Scopes</h3>
            <p className="mt-2 text-sm text-slate-400">
              Only accesses the active spreadsheet you open. Your WooCommerce API keys stay inside
              your own Google Sheet and are never stored on our servers.
            </p>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold">Simple, Transparent Pricing</h2>
        <p className="mt-2 text-center text-sm text-slate-400">
          Start free and upgrade anytime. 14-day money-back guarantee.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
            <div>
              <h3 className="text-xl font-bold">Free</h3>
              <p className="mt-2 text-4xl font-extrabold">
                $0<span className="text-sm font-normal text-slate-400">/mo</span>
              </p>
              <ul className="mt-6 space-y-2 text-sm text-slate-300">
                <li>• 15 sync runs per month</li>
                <li>• Pull Products &amp; Orders (up to 100/page)</li>
                <li>• 2-Way Bulk Product Updates</li>
                <li>• Zero WordPress plugins required</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/60 bg-slate-900 p-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                For Growing Stores
              </div>
              <h3 className="mt-1 text-xl font-bold">Pro</h3>
              <p className="mt-2 text-4xl font-extrabold">
                $19<span className="text-sm font-normal text-slate-400">/mo</span>
                <span className="ml-2 text-sm font-medium text-emerald-400">or $179/yr</span>
              </p>
              <ul className="mt-6 space-y-2 text-sm text-slate-300">
                <li>• Unlimited Pull &amp; Push syncs</li>
                <li>• Unlimited WooCommerce stores</li>
                <li>• Priority email support</li>
                <li>• 14-day refund guarantee</li>
              </ul>
            </div>
            <div>
              <a
                href={GUMROAD_PRO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block w-full rounded-lg bg-emerald-500 py-2.5 text-center text-sm font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Upgrade to Pro
              </a>
              <p className="mt-2 text-center text-xs text-slate-400">
                Instant License Key delivery • 14-day money-back guarantee
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <p>© 2026 UDA Apps • WooSync for Google Sheets™</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms of Service</Link>
            <Link href="/refund" className="hover:text-slate-300">Refund Policy</Link>
            <a href="mailto:support@resumeclimbai.com" className="hover:text-slate-300">Support</a>
            <a
              href="https://pdf.resumeclimbai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300"
            >
              SheetPDF
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}