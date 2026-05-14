const steps = [
  { n: '01', title: 'Free consultation', body: 'Submit the form. We call within an hour to take a brief history and recommend a plan.' },
  { n: '02', title: 'Custom plan', body: 'Your GMC-registered doctor prescribes a drip suited to your goals and bloods.' },
  { n: '03', title: '45-minute drip', body: 'Relax in a private room on Harley Street. Most drips take 30–60 minutes.' },
  { n: '04', title: 'Walk out glowing', body: 'Step back into your day. Many patients feel the lift the same afternoon.' },
];

export function HowItWorks() {
  return (
    <section id="how" className="container py-16 md:py-24">
      <p className="text-sm uppercase tracking-widest text-terracotta-deep">How it works</p>
      <h2 className="mt-2">Four steps. No friction.</h2>
      <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s) => (
          <li key={s.n} className="rounded-2xl border border-sage/15 bg-cream-surface p-6">
            <span className="font-serif text-3xl text-sage">{s.n}</span>
            <h3 className="mt-3 text-ink">{s.title}</h3>
            <p className="mt-2 text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
