'use client';

import { site } from '@/lib/content/site';

export function StickyMobileBar() {
  const onCall = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      const gadsId = process.env.NEXT_PUBLIC_GADS_ID;
      const label = process.env.NEXT_PUBLIC_GADS_CONV_LABEL_CALL;
      if (gadsId && label) {
        (window as any).gtag('event', 'conversion', { send_to: `${gadsId}/${label}` });
      }
    }
  };

  return (
    <div
      role="navigation"
      aria-label="Quick contact"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 grid grid-cols-2 border-t border-sage/20 bg-cream-surface shadow-[0_-8px_24px_-12px_rgba(31,42,34,0.18)]"
    >
      <a href={`tel:${site.phoneE164}`} onClick={onCall} className="flex items-center justify-center gap-2 py-3 min-h-12 text-ink border-r border-sage/20">
        <span aria-hidden="true">☎</span> Call now
      </a>
      <a href="#lead-form" className="flex items-center justify-center gap-2 py-3 min-h-12 bg-terracotta-deep text-cream-surface font-semibold">
        Book Free →
      </a>
    </div>
  );
}
