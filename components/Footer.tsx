import { site as defaultSite, type SiteConfig } from '@/lib/content/site';
import Link from 'next/link';

type Props = { site?: SiteConfig };

export function Footer({ site = defaultSite }: Props) {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="container py-10 grid md:grid-cols-3 gap-6 text-sm text-gray-600">
        <div>
          <p className="font-serif text-brand-dark text-base">{site.name}</p>
          <p className="mt-2">
            {site.address.streetAddress}, {site.address.addressLocality} {site.address.postalCode}
          </p>
          <p className="mt-1"><a href={`tel:${site.phoneE164}`} className="hover:text-brand-gold">{site.phoneDisplay}</a></p>
          <p className="mt-1"><a href={`mailto:${site.email}`} className="hover:text-brand-gold">{site.email}</a></p>
        </div>
        <div>
          <p className="text-brand-dark">Treatments</p>
          <ul className="mt-2 space-y-1">
            <li><a href="#menu" className="hover:text-brand-gold">IV drip menu</a></li>
            <li><a href="#laser" className="hover:text-brand-gold">IV laser therapy</a></li>
            <li><a href="#team" className="hover:text-brand-gold">Clinical team</a></li>
            <li><a href="#location" className="hover:text-brand-gold">Location</a></li>
          </ul>
        </div>
        <div>
          <p className="text-brand-dark">Legal</p>
          <ul className="mt-2 space-y-1">
            <li><Link href="/privacy" className="hover:text-brand-gold">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-brand-gold">Terms</Link></li>
          </ul>
          <p className="mt-4 text-xs">
            Outcomes vary. All treatments are doctor-prescribed after consultation and suitability screening.
            Not suitable in pregnancy or with certain medical conditions.
          </p>
        </div>
      </div>
      <div className="container pb-8 text-xs text-gray-600">
        &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
