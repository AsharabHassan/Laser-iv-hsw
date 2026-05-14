import { site as defaultSite, type SiteConfig } from '@/lib/content/site';

type Props = {
  tone?: 'light' | 'dark';
  site?: SiteConfig;
};

export function TrustStrip({ tone = 'light', site = defaultSite }: Props) {
  const muted = tone === 'dark' ? 'text-white/75' : 'text-gray-600';
  const strong = tone === 'dark' ? 'text-white' : 'text-brand-dark';

  return (
    <div className={`mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm ${muted}`}>
      {site.reviewCount >= 5 && site.reviewAverage > 0 && (
        <div className="flex items-center gap-1">
          <span aria-hidden="true">★★★★★</span>
          <span className={strong}>{site.reviewAverage}</span>
          <span>({site.reviewCount} Google reviews)</span>
        </div>
      )}
      <div>GMC-registered doctor</div>
      <div>Doctor-prescribed infusions</div>
      <div>{site.hours}</div>
    </div>
  );
}
