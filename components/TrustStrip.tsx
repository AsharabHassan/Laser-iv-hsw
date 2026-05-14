import { site } from '@/lib/content/site';

export function TrustStrip() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
      <div className="flex items-center gap-1">
        <span aria-hidden="true">★★★★★</span>
        <span className="text-ink">4.9</span>
        {site.reviewCount > 0 && <span>({site.reviewCount} Google reviews)</span>}
      </div>
      <div>GMC-registered doctor</div>
      <div>{site.hours}</div>
    </div>
  );
}
