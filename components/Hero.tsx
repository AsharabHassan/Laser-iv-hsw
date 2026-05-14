import { LeadForm } from './LeadForm';
import { TrustStrip } from './TrustStrip';

export function Hero() {
  return (
    <section className="container pt-8 md:pt-16 pb-12 md:pb-20 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      <div>
        <p className="text-sm uppercase tracking-widest text-brand-goldHover">IV Drip + Laser Therapy · Harley Street</p>
        <h1 className="mt-3">
          IV drips, supercharged by laser.<br />
          <span className="text-brand-gold">London&rsquo;s most advanced wellness infusion.</span>
        </h1>
        <p className="mt-5 text-lg text-gray-600 max-w-xl">
          Pair any of our doctor-led IV drips with intravenous laser therapy &mdash; a clinically distinct upgrade
          almost no other Harley Street clinic offers. From <span className="text-brand-dark font-medium">£150</span>,
          add laser for <span className="text-brand-dark font-medium">+£195</span>.
        </p>
        <TrustStrip />
      </div>
      <div id="lead-form" className="md:pl-6">
        <LeadForm variant="hero" id="hero-form" />
      </div>
    </section>
  );
}
