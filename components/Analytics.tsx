'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

export function Analytics() {
  const [consent, setConsent] = useState(false);
  useEffect(() => {
    setConsent(localStorage.getItem('hsw-consent') === 'granted');
    const handler = () => setConsent(localStorage.getItem('hsw-consent') === 'granted');
    window.addEventListener('hsw-consent-change', handler);
    return () => window.removeEventListener('hsw-consent-change', handler);
  }, []);

  const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
  const gads = process.env.NEXT_PUBLIC_GADS_ID;
  if (!consent || (!ga4 && !gads)) return null;

  return (
    <>
      {ga4 && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${ga4}', { anonymize_ip: true });
            ${gads ? `gtag('config', '${gads}');` : ''}
          `}</Script>
        </>
      )}
    </>
  );
}
