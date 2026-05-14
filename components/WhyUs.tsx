const items = [
  { title: 'IV laser, with every drip', body: 'Pair any infusion with intravenous laser therapy from +£195 — a clinically distinct upgrade almost no other Harley Street clinic offers.' },
  { title: 'Doctor-led', body: 'Every treatment is prescribed and overseen by a GMC-registered doctor — not a beautician.' },
  { title: 'Harley Street location', body: 'London\'s medical heart. Private treatment rooms, easy access from Oxford Circus and Regent\'s Park.' },
];

export function WhyUs() {
  return (
    <section className="bg-cream-surface border-y border-sage/10 py-12 md:py-16">
      <div className="container grid md:grid-cols-3 gap-8">
        {items.map((it) => (
          <div key={it.title}>
            <p className="font-serif text-xl text-sage">{it.title}</p>
            <p className="mt-2 text-muted">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
