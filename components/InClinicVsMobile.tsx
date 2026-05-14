import { site as defaultSite, type SiteConfig } from '@/lib/content/site';

type Props = { site?: SiteConfig };

const points = [
  {
    title: 'IV laser therapy is clinic-only',
    body: 'The equipment is medical-grade and not designed for a mobile visit. Laser-enhanced infusion is delivered in clinic.',
  },
  {
    title: 'Sterile, controlled environment',
    body: 'Private treatment rooms, aseptic standards and observation equipment reduce avoidable clinical risk.',
  },
  {
    title: 'GMC doctor on site',
    body: 'A registered doctor is available throughout your treatment pathway, from prescription to suitability screening.',
  },
  {
    title: 'Diagnostics on hand',
    body: 'Bloods, blood pressure, ECG and observation equipment are available when clinically required.',
  },
  {
    title: 'No travel surcharge',
    body: 'Our headline price is the clinic price, without home-visit travel fees, parking fees or mobile minimum spend.',
  },
  {
    title: 'A proper recovery space',
    body: 'Reclining medical chairs, quiet rooms and a treatment schedule designed around recovery rather than rushing.',
  },
];

export function InClinicVsMobile({ site = defaultSite }: Props) {
  return (
    <section id="why-clinic" className="bg-brand-gray border-y border-gray-200 py-16 md:py-24">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-brand-goldHover">Why come in</p>
          <h2 className="mt-2">In-clinic, not at home.</h2>
          <p className="mt-4 text-gray-700">
            IV therapy is safer and more controlled in a clinical setting. Our {site.address.streetName} clinic is built for
            screening, observation and doctor-led treatment planning.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((p) => (
            <div key={p.title} className="rounded-lg bg-white border border-gray-200 p-6 shadow-soft">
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
