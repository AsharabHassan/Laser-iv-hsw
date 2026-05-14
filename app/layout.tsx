import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Harley Street Wellness — Doctor-led IV Drips in London',
  description: 'Doctor-led IV drip therapy on Harley Street. From £150. Same-day appointments. Book your free consultation.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
