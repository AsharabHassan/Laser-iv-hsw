import Image from 'next/image';
import { site as defaultSite, type SiteConfig } from '@/lib/content/site';
import { LeadForm } from './LeadForm';
import { TrustStrip } from './TrustStrip';

type Props = { site?: SiteConfig };

export function Hero({ site = defaultSite }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark text-white">
      <Image
        src="/images/hero-treatment-suite.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(17,24,39,0.96)_0%,rgba(17,24,39,0.88)_44%,rgba(17,24,39,0.42)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-brand-dark to-transparent" />

      <div className="container grid min-h-[760px] items-center gap-10 py-16 md:grid-cols-[1.04fr,0.96fr] md:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-brand-gold">Doctor-led wellness / {site.address.postalCode}</p>
          <h1 className="mt-3 text-white">
            {site.name} IV drips, enhanced with laser therapy.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            A private {site.cityDescriptor} clinic for prescribed IV infusions, wellness medicine and low-level laser
            therapy. Consultations are led by GMC-registered doctors at {site.address.streetAddress}.
          </p>
          <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            <div className="border-l border-white/20 pl-4">
              <p className="text-xl font-serif text-white md:text-2xl">1:1</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-white/70">Doctor consult</p>
            </div>
            <div className="border-l border-white/20 pl-4">
              <p className="text-xl font-serif text-white md:text-2xl">4</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-white/70">Laser wavelengths</p>
            </div>
            <div className="border-l border-white/20 pl-4">
              <p className="text-xl font-serif text-white md:text-2xl">{site.postcodeArea}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-white/70">{site.cityDescriptor}</p>
            </div>
          </div>
          <TrustStrip tone="dark" site={site} />
        </div>
        <div id="lead-form" className="md:pl-6">
          <LeadForm variant="hero" id="hero-form" site={site} />
        </div>
      </div>
    </section>
  );
}
