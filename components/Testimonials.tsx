import Image from 'next/image';
import { testimonials } from '@/lib/content/testimonials';

export function Testimonials() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-[0.85fr,1.15fr] md:items-end">
          <div>
            <p className="text-sm uppercase tracking-widest text-brand-goldHover">Patient experience</p>
            <h2 className="mt-2">What the appointment is built around.</h2>
          </div>
          <p className="text-gray-600 md:max-w-xl md:justify-self-end">
            The appointment is structured around suitability, privacy and a clear treatment plan before anything is
            administered.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <article key={t.title} className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-soft">
              <div className="relative aspect-[4/3] bg-brand-gray">
                <Image
                  src={t.image}
                  alt={t.imageAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/45 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-brand-dark">{t.title}</h3>
                <p className="mt-3 text-gray-600">{t.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
