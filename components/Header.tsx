import Link from 'next/link';
import { site as defaultSite, type SiteConfig } from '@/lib/content/site';
import { CalendarBookingButton } from './CalendarBookingButton';

type Props = { site?: SiteConfig; homeHref?: string };

export function Header({ site = defaultSite, homeHref = '/' }: Props) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="container flex items-center justify-between py-3 md:py-4">
        <Link href={homeHref} className="font-serif text-lg md:text-xl text-brand-dark">
          {site.name}
        </Link>
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm">
          <a href="#laser" className="text-brand-dark hover:text-brand-gold font-medium">IV Laser</a>
          <a href="#menu" className="text-brand-dark hover:text-brand-gold">Drips</a>
          <a href="#team" className="text-brand-dark hover:text-brand-gold">Doctors</a>
          <a href="#why-clinic" className="text-brand-dark hover:text-brand-gold">Why in-clinic</a>
          <a href="#location" className="text-brand-dark hover:text-brand-gold">Location</a>
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={`tel:${site.phoneE164}`} className="hidden sm:inline text-sm text-brand-dark hover:text-brand-gold">
            {site.phoneDisplay}
          </a>
          <CalendarBookingButton className="rounded-xl bg-brand-gold hover:bg-brand-goldHover text-brand-dark px-4 py-2 text-sm font-medium min-h-10 flex items-center">
            Book Online
          </CalendarBookingButton>
        </div>
      </div>
    </header>
  );
}
