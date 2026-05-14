import { site as defaultSite, type SiteConfig } from '@/lib/content/site';

type Props = { site?: SiteConfig };

export function WhyUs({ site = defaultSite }: Props) {
  const items = [
    {
      title: 'IV laser, with every drip',
      body: 'Pair any infusion with intravenous laser therapy from +£195, prescribed after clinical screening.',
    },
    {
      title: 'Doctor-led',
      body: 'Every treatment is prescribed and overseen by a GMC-registered doctor, not a walk-in wellness menu.',
    },
    {
      title: `${site.cityDescriptor.charAt(0).toUpperCase() + site.cityDescriptor.slice(1)} clinic`,
      body: `Private treatment rooms at ${site.address.streetAddress}, ${site.address.addressLocality} ${site.address.postalCode}.`,
    },
  ];

  return (
    <section className="bg-white border-y border-gray-200 py-12 md:py-16">
      <div className="container grid md:grid-cols-3 gap-8">
        {items.map((it) => (
          <div key={it.title}>
            <p className="font-serif text-xl text-brand-gold">{it.title}</p>
            <p className="mt-2 text-gray-600">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
