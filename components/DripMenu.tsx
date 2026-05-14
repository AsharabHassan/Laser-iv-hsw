import { drips } from '@/lib/content/drips';
import { DripCard } from './DripCard';

export function DripMenu() {
  const visible = drips.filter((d) => d.category !== 'laser' && d.category !== 'booster');
  const boosters = drips.filter((d) => d.category === 'booster');

  return (
    <section id="menu" className="container py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="text-sm uppercase tracking-widest text-brand-goldHover">The menu</p>
        <h2 className="mt-2">Pick your base drip. Add laser if clinically appropriate.</h2>
        <p className="mt-4 text-gray-600">
          Every drip is prescribed by a GMC-registered doctor after a free consultation. IV laser therapy can be
          added for +&pound;195 when it fits your treatment plan.
        </p>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((d) => <DripCard key={d.id} drip={d} />)}
      </div>

      <div className="mt-16">
        <h3 className="text-brand-dark">Booster shots</h3>
        <p className="mt-1 text-gray-600">Quick add-ons, usually completed in around five minutes in clinic.</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {boosters.map((d) => (
            <div key={d.id} className="rounded-lg bg-white border border-gray-200 p-4 flex items-baseline justify-between">
              <span className="text-brand-dark">{d.name.replace(' Booster Shot', '')}</span>
              <span className="text-brand-goldHover font-medium">{d.priceLabel}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-10 text-sm text-gray-600 max-w-3xl">
        Not suitable during pregnancy or with certain medical conditions. We always screen for contraindications
        during your free consultation before treatment.
      </p>
    </section>
  );
}
