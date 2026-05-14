import { site } from '@/lib/content/site';

export function TrustStrip() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600">
      {site.reviewCount >= 5 && site.reviewAverage > 0 && (
        <div className="flex items-center gap-1">
          <span aria-hidden="true">★★★★★</span>
          <span className="text-brand-dark">{site.reviewAverage}</span>
          <span>({site.reviewCount} Google reviews)</span>
        </div>
      )}
      <div>GMC-registered doctor</div>
      <div>Doctor-prescribed infusions</div>
      <div>{site.hours}</div>
    </div>
  );
}
