import { LeadForm } from './LeadForm';
import { TrustStrip } from './TrustStrip';

export function Hero() {
  return (
    <section className="container pt-8 md:pt-16 pb-12 md:pb-20 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      <div>
        <p className="text-sm uppercase tracking-widest text-terracotta-deep">IV Drip Therapy · Harley Street</p>
        <h1 className="mt-3">
          Doctor-led IV drips on Harley Street.<br />
          <span className="text-sage">Feel the difference in 45 minutes.</span>
        </h1>
        <p className="mt-5 text-lg text-muted max-w-xl">
          From <span className="text-ink font-medium">£150</span>. GMC-registered doctor.
          Same-day appointments. Book your free online consultation.
        </p>
        <TrustStrip />
      </div>
      <div id="lead-form" className="md:pl-6">
        <LeadForm variant="hero" id="hero-form" />
      </div>
    </section>
  );
}
