import { drips, LASER_ADDON_LABEL } from '@/lib/content/drips';

const wavelengths = [
  { name: 'Red', tone: 'bg-red-100 text-red-800', body: 'ATP production, circulation and cellular energy.' },
  { name: 'Blue', tone: 'bg-blue-100 text-blue-800', body: 'Anti-inflammatory and anti-microbial action.' },
  { name: 'Green', tone: 'bg-green-100 text-green-800', body: 'Oxygenation and pain reduction.' },
  { name: 'Yellow', tone: 'bg-yellow-100 text-yellow-800', body: 'Mood, serotonin and skin support.' },
];

export function LaserSection() {
  const single = drips.find((d) => d.id === 'laser-single');
  const course = drips.find((d) => d.id === 'laser-6');

  return (
    <section id="laser" className="bg-ink text-cream py-16 md:py-24">
      <div className="container grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        <div>
          <p className="text-sm uppercase tracking-widest text-cream-surface/70">The Harley Street Wellness difference</p>
          <h2 className="mt-2 text-cream">The upgrade behind every drip we give.</h2>
          <p className="mt-5 text-cream/80">
            IV laser therapy delivers low-level laser wavelengths directly into the bloodstream during your infusion.
            The result: cells absorb the vitamins, minerals and amino acids more efficiently — patients describe it
            as a deeper, longer-lasting effect than a drip alone.
          </p>
          <p className="mt-3 text-cream/80">
            We are one of the very few Harley Street clinics offering this. Add it to any drip for <span className="text-cream font-semibold">{LASER_ADDON_LABEL}</span>,
            or book a standalone session.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
            <div className="rounded-2xl bg-terracotta-deep text-cream-surface p-4">
              <p className="text-cream-surface text-xs uppercase tracking-wide">Add to any drip</p>
              <p className="mt-1 text-2xl font-serif">{LASER_ADDON_LABEL}</p>
            </div>
            {single && (
              <div className="rounded-2xl bg-cream/5 border border-cream/10 p-4">
                <p className="text-cream/70 text-xs uppercase tracking-wide">Standalone</p>
                <p className="mt-1 text-2xl font-serif text-cream">{single.priceLabel}</p>
              </div>
            )}
            {course && (
              <div className="rounded-2xl bg-cream/5 border border-cream/10 p-4">
                <p className="text-cream/70 text-xs uppercase tracking-wide">Course of 6</p>
                <p className="mt-1 text-2xl font-serif text-cream">{course.priceLabel}</p>
              </div>
            )}
          </div>

          <a href="#lead-form" className="mt-8 inline-flex rounded-xl bg-terracotta-deep hover:bg-terracotta-deep/90 text-cream-surface font-semibold px-6 py-3 min-h-12 items-center">
            Book a drip + laser consult
          </a>
        </div>

        <ul className="grid grid-cols-2 gap-4">
          {wavelengths.map((w) => (
            <li key={w.name} className="rounded-2xl bg-cream/5 border border-cream/10 p-5">
              <span className={`inline-flex rounded-full ${w.tone} px-3 py-1 text-xs font-medium`}>{w.name} light</span>
              <p className="mt-3 text-cream/85 text-sm">{w.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
