import { site as defaultSite, type SiteConfig } from '@/lib/content/site';

type Props = { site?: SiteConfig };

export function HowItWorks({ site = defaultSite }: Props) {
  const steps = [
    { n: '01', title: 'Free consultation', body: 'Submit the form. We call within an hour to take a brief history and recommend a plan.' },
    { n: '02', title: 'Custom plan', body: 'Your GMC-registered doctor prescribes a drip suited to your goals and bloods.' },
    { n: '03', title: 'Clinic appointment', body: `Relax in a private room at ${site.address.streetName}. Most drips take 30-60 minutes.` },
    { n: '04', title: 'Aftercare', body: 'Leave with simple guidance on hydration, recovery and when to book follow-up treatment.' },
  ];

  return (
    <section id="how" className="container py-16 md:py-24">
      <p className="text-sm uppercase tracking-widest text-brand-goldHover">How it works</p>
      <h2 className="mt-2">A clear clinical pathway.</h2>
      <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s) => (
          <li key={s.n} className="rounded-lg border border-gray-200 bg-white p-6">
            <span className="font-serif text-3xl text-brand-gold">{s.n}</span>
            <h3 className="mt-3 text-brand-dark">{s.title}</h3>
            <p className="mt-2 text-gray-600">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
