'use client';

import { useEffect, useState } from 'react';

export function ConsentBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem('hsw-consent')) setShow(true);
  }, []);

  const choose = (value: 'granted' | 'denied') => {
    localStorage.setItem('hsw-consent', value);
    window.dispatchEvent(new Event('hsw-consent-change'));
    setShow(false);
  };

  if (!show) return null;

  return (
    <div role="dialog" aria-label="Cookie preferences" className="fixed bottom-20 md:bottom-4 inset-x-2 md:inset-x-auto md:right-4 z-50 max-w-md rounded-2xl bg-ink text-cream-surface p-4 shadow-soft">
      <p className="text-sm">
        We use cookies for analytics and to measure ads performance. You can accept or decline non-essential cookies.
      </p>
      <div className="mt-3 flex gap-2">
        <button onClick={() => choose('granted')} className="rounded-xl bg-terracotta-deep hover:bg-terracotta-deep/90 text-cream-surface px-4 py-2 text-sm font-semibold">Accept</button>
        <button onClick={() => choose('denied')} className="rounded-xl border border-cream/30 text-cream px-4 py-2 text-sm">Decline</button>
      </div>
    </div>
  );
}
