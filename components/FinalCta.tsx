import { site as defaultSite, type SiteConfig } from '@/lib/content/site';
import { LeadForm } from './LeadForm';

type Props = { site?: SiteConfig };

export function FinalCta({ site = defaultSite }: Props) {
  return (
    <section id="final-cta" className="container py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      <div>
        <p className="text-sm uppercase tracking-widest text-brand-goldHover">Ready when you are</p>
        <h2 className="mt-2">Book your free consultation.</h2>
        <p className="mt-4 text-gray-600 max-w-md">
          No obligation. We call you back within an hour during clinic hours to plan the right drip for you.
        </p>
      </div>
      <LeadForm variant="cta" id="footer-form" site={site} />
    </section>
  );
}
