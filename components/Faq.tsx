import { faq as defaultFaq, type FaqItem } from '@/lib/content/faq';

type Props = { items?: FaqItem[] };

export function Faq({ items = defaultFaq }: Props) {
  return (
    <section id="faq" className="container py-16 md:py-24">
      <p className="text-sm uppercase tracking-widest text-brand-goldHover">FAQ</p>
      <h2 className="mt-2">Common questions, answered.</h2>
      <div className="mt-10 max-w-3xl divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
        {items.map((item, i) => (
          <details key={i} className="group p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-brand-dark font-medium">
              <span>{item.q}</span>
              <span aria-hidden="true" className="text-brand-gold transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
            </summary>
            <p className="mt-3 text-gray-600">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
