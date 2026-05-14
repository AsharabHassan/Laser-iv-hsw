import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { ConsentBanner } from '@/components/ConsentBanner';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({
  subsets: ['latin'], variable: '--font-fraunces', display: 'swap', weight: ['400', '500', '600'],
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
    <html lang="en-GB" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-cream text-ink antialiased font-sans">
        {children}
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  );
}
