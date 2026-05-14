const points = [
  {
    title: 'IV laser therapy is clinic-only',
    body: 'The equipment is medical-grade and not portable. Mobile services physically cannot deliver our laser-enhanced infusion — it is the single biggest reason patients choose us.',
  },
  {
    title: 'Sterile, regulated environment',
    body: 'Our private treatment rooms meet medical-grade aseptic standards. Reduces infection risk versus an infusion administered on a sofa or hotel bed.',
  },
  {
    title: 'GMC doctor on site',
    body: 'A registered doctor is on the premises throughout your treatment to handle any reaction immediately. Mobile services typically send a single roving nurse with no clinical backup.',
  },
  {
    title: 'Full diagnostics on hand',
    body: 'Bloods, blood pressure, ECG and observation equipment available the moment you need them. Not something a mobile bag can carry.',
  },
  {
    title: 'No travel surcharge',
    body: 'Home and hotel IV services routinely add £30–£100 in travel fees, parking, and minimum spend. Our headline price is the price.',
  },
  {
    title: 'A proper recovery space',
    body: 'Reclining medical chair, calm lighting, fresh air, espresso afterwards. Designed for the experience — not your kitchen counter.',
  },
];

export function InClinicVsMobile() {
  return (
    <section id="why-clinic" className="bg-brand-gray border-y border-gray-200 py-16 md:py-24">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-brand-goldHover">Why come in</p>
          <h2 className="mt-2">In-clinic, not at home. Here&rsquo;s why it matters.</h2>
          <p className="mt-4 text-gray-700">
            Most London IV providers are mobile &mdash; a nurse drives to your living room with a kit bag.
            We are deliberately a clinic. The treatment is better, safer, and more effective in the right setting.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-soft">
              <p className="font-serif text-xl text-brand-dark">{p.title}</p>
              <p className="mt-2 text-gray-700">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#lead-form" className="rounded-xl bg-brand-gold hover:bg-brand-goldHover text-brand-dark font-semibold px-6 py-3 min-h-12 inline-flex items-center">
            Book your in-clinic visit
          </a>
          <span className="text-sm text-gray-600">Same-day appointments often available.</span>
        </div>
      </div>
    </section>
  );
}
