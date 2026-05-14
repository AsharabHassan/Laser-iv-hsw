import type { Metadata } from 'next';
import { Lato, Playfair_Display } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { ConsentBanner } from '@/components/ConsentBanner';
import './globals.css';

const lato = Lato({ subsets: ['latin'], variable: '--font-lato', display: 'swap', weight: ['300', '400', '700'] });
const playfair = Playfair_Display({
  subsets: ['latin'], variable: '--font-playfair', display: 'swap', weight: ['400', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Harley Street Wellness — IV Drips + Laser Therapy in London',
  description: 'Doctor-led IV drips supercharged with intravenous laser therapy on Harley Street. From £150, add laser for +£195. Same-day appointments. Book your free consultation.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  openGraph: {
    title: 'IV Drips + Laser Therapy on Harley Street — Harley Street Wellness',
    description: 'The combo barely anyone in London offers. IV drips from £150, add laser for +£195.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${lato.variable} ${playfair.variable}`}>
      <body className="bg-white text-gray-800 antialiased font-sans">
        {children}
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  );
}
