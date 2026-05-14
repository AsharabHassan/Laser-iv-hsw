import { faq } from '@/lib/content/faq';

export function Faq() {
  return (
    <section id="faq" className="container py-16 md:py-24">
      <p className="text-sm uppercase tracking-widest text-terracotta-deep">FAQ</p>
      <h2 className="mt-2">Common questions, answered.</h2>
      <div className="mt-10 max-w-3xl divide-y divide-sage/15 rounded-2xl border border-sage/15 bg-cream-surface">
        {faq.map((item, i) => (
          <details key={i} className="group p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-ink font-medium">
              <span>{item.q}</span>
              <span aria-hidden="true" className="text-sage transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
            </summary>
            <p className="mt-3 text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
