import { site } from '@/lib/content/site';

export function AboutDoctor() {
  return (
    <section className="container py-16 md:py-24 grid md:grid-cols-[1fr,2fr] gap-10 md:gap-16 items-start">
      <div className="rounded-2xl bg-brand-gray aspect-[4/5] flex items-center justify-center text-brand-dark">
        <span className="font-serif">Photo of {site.doctor.name}</span>
      </div>
      <div>
        <p className="text-sm uppercase tracking-widest text-brand-goldHover">Your clinical lead</p>
        <h2 className="mt-2">{site.doctor.name}</h2>
        <p className="mt-2 text-gray-600">GMC #{site.doctor.gmcNumber}</p>
        <p className="mt-5 text-gray-800">{site.doctor.bioShort}</p>
        <p className="mt-4 text-gray-800">
          Every treatment at Harley Street Wellness is prescribed and overseen by a GMC-registered doctor.
        </p>
      </div>
    </section>
  );
}
