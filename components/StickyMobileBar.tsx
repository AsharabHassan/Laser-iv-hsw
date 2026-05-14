'use client';

import { site as defaultSite, type SiteConfig } from '@/lib/content/site';
import { CalendarBookingButton } from './CalendarBookingButton';

type Props = { site?: SiteConfig };

export function StickyMobileBar({ site = defaultSite }: Props) {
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
      className="md:hidden fixed bottom-0 inset-x-0 z-50 grid grid-cols-2 border-t border-gray-200 bg-white shadow-[0_-8px_24px_-12px_rgba(31,42,34,0.18)]"
    >
      <a href={`tel:${site.phoneE164}`} onClick={onCall} className="flex items-center justify-center gap-2 py-3 min-h-12 text-brand-dark border-r border-gray-200">
        Call now
      </a>
      <CalendarBookingButton className="flex items-center justify-center gap-2 py-3 min-h-12 bg-brand-gold text-brand-dark font-semibold">
        Book Online
      </CalendarBookingButton>
    </div>
  );
}
