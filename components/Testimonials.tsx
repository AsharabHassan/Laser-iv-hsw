import { testimonials } from '@/lib/content/testimonials';

export function Testimonials() {
  return (
    <section className="bg-white border-y border-gray-200 py-16 md:py-24">
      <div className="container">
        <p className="text-sm uppercase tracking-widest text-brand-goldHover">Patient stories</p>
        <h2 className="mt-2">What our patients say.</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure key={i} className="rounded-2xl border border-gray-200 bg-white p-6">
              <blockquote className="text-gray-800 font-serif text-lg leading-snug">"{t.quote}"</blockquote>
              <figcaption className="mt-4 text-sm text-gray-600">— {t.author} · {t.service}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
