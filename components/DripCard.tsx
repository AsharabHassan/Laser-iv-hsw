import type { Drip } from '@/lib/content/drips';
import { LASER_ADDON_LABEL } from '@/lib/content/drips';

export function DripCard({ drip }: { drip: Drip }) {
  const showLaserAddon = drip.category !== 'laser' && drip.category !== 'booster' && drip.category !== 'bespoke';

  return (
    <article className={`relative rounded-2xl bg-cream-surface border ${drip.featured ? 'border-terracotta/40' : 'border-sage/15'} p-5 sm:p-6 shadow-soft flex flex-col`}>
      {drip.featured && (
        <span className="absolute -top-3 left-5 rounded-full bg-terracotta-deep text-cream-surface text-[11px] uppercase tracking-wide px-3 py-1">
          Popular
        </span>
      )}
      <header className="flex items-start justify-between gap-3">
        <h3 className="text-ink">{drip.name}</h3>
        <span className="shrink-0 text-terracotta-deep font-medium">{drip.priceLabel}</span>
      </header>
      <p className="mt-2 text-sm text-muted">{drip.duration}</p>
      <p className="mt-3 text-ink/90">{drip.blurb}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {drip.ingredients.slice(0, 4).map((ing) => (
          <li key={ing} className="text-xs rounded-full bg-sage/10 text-sage-dark px-2.5 py-1">{ing}</li>
        ))}
      </ul>
      {showLaserAddon && (
        <div className="mt-4 flex items-center justify-between rounded-xl bg-ink/[0.04] border border-sage/15 px-3 py-2 text-sm">
          <span className="text-ink/80">
            <span aria-hidden="true">+ </span>Add IV laser therapy
          </span>
          <span className="font-medium text-terracotta-deep">{LASER_ADDON_LABEL}</span>
        </div>
      )}
      <a href="#lead-form" className="mt-5 inline-flex justify-center rounded-xl bg-sage hover:bg-sage-dark text-cream-surface font-medium px-4 py-3 min-h-12">
        Book free consult
      </a>
    </article>
  );
}
