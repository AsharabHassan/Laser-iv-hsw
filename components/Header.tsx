import Link from 'next/link';
import { site } from '@/lib/content/site';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-sage/10">
      <div className="container flex items-center justify-between py-3 md:py-4">
        <Link href="/" className="font-serif text-lg md:text-xl text-ink">
          {site.name}
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#laser" className="text-ink hover:text-sage font-medium">IV Laser</a>
          <a href="#menu" className="text-ink hover:text-sage">Drip menu</a>
          <a href="#how" className="text-ink hover:text-sage">How it works</a>
          <a href="#faq" className="text-ink hover:text-sage">FAQ</a>
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={`tel:${site.phoneE164}`} className="hidden sm:inline text-sm text-ink hover:text-sage">
            {site.phoneDisplay}
          </a>
          <a href="#lead-form" className="rounded-xl bg-sage hover:bg-sage-dark text-cream-surface px-4 py-2 text-sm font-medium min-h-10 flex items-center">
            Book Free
          </a>
        </div>
      </div>
    </header>
  );
}
