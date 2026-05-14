import { site } from '@/lib/content/site';

export function AboutDoctor() {
  return (
    <section className="container py-16 md:py-24 grid md:grid-cols-[1fr,2fr] gap-10 md:gap-16 items-start">
      <div className="rounded-2xl bg-sage/10 aspect-[4/5] flex items-center justify-center text-sage-dark">
        <span className="font-serif">Photo of {site.doctor.name}</span>
      </div>
      <div>
        <p className="text-sm uppercase tracking-widest text-terracotta-deep">Your clinical lead</p>
        <h2 className="mt-2">{site.doctor.name}</h2>
        <p className="mt-2 text-muted">GMC #{site.doctor.gmcNumber}</p>
        <p className="mt-5 text-ink/90">{site.doctor.bioShort}</p>
        <p className="mt-4 text-ink/90">
          Every treatment at Harley Street Wellness is prescribed and overseen by a GMC-registered doctor.
        </p>
      </div>
    </section>
  );
}
