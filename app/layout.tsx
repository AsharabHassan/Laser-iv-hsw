import type { Metadata } from 'next';
import { Lato, Playfair_Display } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { ConsentBanner } from '@/components/ConsentBanner';
import { GoogleTagManager, GoogleTagManagerNoScript } from '@/components/GoogleTagManager';
import './globals.css';

const lato = Lato({ subsets: ['latin'], variable: '--font-lato', display: 'swap', weight: ['300', '400', '700'] });
const playfair = Playfair_Display({
  subsets: ['latin'], variable: '--font-playfair', display: 'swap', weight: ['400', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Harley Street Wellness - IV Drips + Laser Therapy in London',
  description: 'Doctor-led IV drips and optional intravenous laser therapy at 1-5 Portpool Lane, London EC1N 7UU. Drips from \u00a3150, add laser for +\u00a3195.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  openGraph: {
    title: 'IV Drips + Laser Therapy in London - Harley Street Wellness',
    description: 'Doctor-led IV drips and optional IV laser therapy at 1-5 Portpool Lane, London EC1N 7UU.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${lato.variable} ${playfair.variable}`}>
      <body className="bg-white text-gray-800 antialiased font-sans">
        <GoogleTagManagerNoScript />
        {children}
        <ConsentBanner />
        <Analytics />
        <GoogleTagManager />
      </body>
    </html>
  );
}
