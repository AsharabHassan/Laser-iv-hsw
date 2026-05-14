import { site } from '@/lib/content/site';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-sage/15 bg-cream">
      <div className="container py-10 grid md:grid-cols-3 gap-6 text-sm text-muted">
        <div>
          <p className="font-serif text-ink text-base">{site.name}</p>
          <p className="mt-2">{site.address.streetAddress}, {site.address.addressLocality} {site.address.postalCode}</p>
          <p className="mt-1"><a href={`tel:${site.phoneE164}`} className="hover:text-sage">{site.phoneDisplay}</a></p>
          <p className="mt-1"><a href={`mailto:${site.email}`} className="hover:text-sage">{site.email}</a></p>
        </div>
        <div>
          <p className="text-ink">Treatments</p>
          <ul className="mt-2 space-y-1">
            <li><a href="#menu" className="hover:text-sage">IV drip menu</a></li>
            <li><a href="#laser" className="hover:text-sage">IV laser therapy</a></li>
            <li><a href="#faq" className="hover:text-sage">FAQ</a></li>
          </ul>
        </div>
        <div>
          <p className="text-ink">Legal</p>
          <ul className="mt-2 space-y-1">
            <li><Link href="/privacy" className="hover:text-sage">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-sage">Terms</Link></li>
          </ul>
          <p className="mt-4 text-xs">
            Treatments may help with the concerns described. Outcomes vary. All treatments are doctor-prescribed after consultation. Not suitable in pregnancy or with certain medical conditions.
          </p>
        </div>
      </div>
      <div className="container pb-8 text-xs text-muted">© {new Date().getFullYear()} {site.legalName}. All rights reserved.</div>
    </footer>
  );
}
