import { testimonials } from '@/lib/content/testimonials';

export function Testimonials() {
  return (
    <section className="bg-cream-surface border-y border-sage/10 py-16 md:py-24">
      <div className="container">
        <p className="text-sm uppercase tracking-widest text-terracotta-deep">Patient stories</p>
        <h2 className="mt-2">What our patients say.</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure key={i} className="rounded-2xl border border-sage/15 bg-cream p-6">
              <blockquote className="text-ink/90 font-serif text-lg leading-snug">"{t.quote}"</blockquote>
              <figcaption className="mt-4 text-sm text-muted">— {t.author} · {t.service}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
