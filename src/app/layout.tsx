import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WooSync — No-Plugin 2-Way WooCommerce Sync for Google Sheets',
  description:
    'Pull WooCommerce products & orders into Google Sheets and bulk-push price and stock updates back in one click. No WordPress plugin required.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
