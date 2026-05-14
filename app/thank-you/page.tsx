import Link from 'next/link';
import { site } from '@/lib/content/site';

export const metadata = { title: 'Thank you — Harley Street Wellness' };

export default function ThankYou() {
  return (
    <main className="container py-24 max-w-2xl">
      <h1>Thanks — we've got it.</h1>
      <p className="mt-4 text-gray-600">
        A member of our clinical team will call you within the hour during opening hours ({site.hours}).
      </p>
      <p className="mt-4">
        Prefer to talk now? Call <a className="text-brand-gold underline underline-offset-4" href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>.
      </p>
      <p className="mt-8"><Link href="/" className="text-brand-gold">← Back to the home page</Link></p>
    </main>
  );
}
