'use client';

import { useEffect, useId, useState } from 'react';
import { site as defaultSite, type SiteConfig } from '@/lib/content/site';

type Props = {
  children: React.ReactNode;
  className?: string;
  site?: SiteConfig;
};

export function CalendarBookingButton({ children, className, site = defaultSite }: Props) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const calendarReady = !site.calendarUrl.includes('REPLACE_ME');

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-dark/80 p-3 backdrop-blur-sm" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-white/10 bg-white shadow-soft"
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 md:px-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-brand-goldHover">Online booking</p>
                <h2 id={titleId} className="text-lg md:text-2xl">Choose a consultation time.</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close calendar"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-2xl leading-none text-brand-dark hover:border-brand-gold"
              >
                ×
              </button>
            </div>

            {calendarReady ? (
              <iframe
                title={`${site.name} online booking calendar`}
                src={site.calendarUrl}
                className="min-h-0 flex-1 border-0"
                loading="lazy"
              />
            ) : (
              <div className="flex flex-1 items-center justify-center bg-brand-gray p-8 text-center">
                <div className="max-w-md">
                  <h3>Calendar URL needed</h3>
                  <p className="mt-3 text-gray-600">
                    Add your HighLevel calendar URL to NEXT_PUBLIC_GHL_CALENDAR_URL in .env.local, then restart the
                    local server.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
