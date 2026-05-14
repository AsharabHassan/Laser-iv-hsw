'use client';

import { useRef, useState, useTransition } from 'react';
import { submitLead, type LeadSource } from '@/app/actions/submit-lead';
import { site as defaultSite, type SiteConfig } from '@/lib/content/site';

type Props = { variant?: 'hero' | 'cta'; id?: string; site?: SiteConfig };

export function LeadForm({ variant = 'hero', id = 'lead-form', site = defaultSite }: Props) {
  const formMountedAt = useRef(Date.now());
  const [state, setState] = useState<'idle' | 'ok' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
    const source: LeadSource = {
      page: typeof window !== 'undefined' ? window.location.pathname : '/',
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      utm_source: params.get('utm_source') ?? undefined,
      utm_medium: params.get('utm_medium') ?? undefined,
      utm_campaign: params.get('utm_campaign') ?? undefined,
      utm_content: params.get('utm_content') ?? undefined,
      utm_term: params.get('utm_term') ?? undefined,
      gclid: params.get('gclid') ?? undefined,
    };

    startTransition(async () => {
      const result = await submitLead({
        name: String(fd.get('name') ?? ''),
        phone: String(fd.get('phone') ?? ''),
        email: String(fd.get('email') ?? ''),
        website: String(fd.get('website') ?? ''),
        submittedAt: formMountedAt.current,
        source,
      });
      if (result.ok) {
        setState('ok');
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'generate_lead', { form_variant: variant });
          const gadsId = process.env.NEXT_PUBLIC_GADS_ID;
          const label = process.env.NEXT_PUBLIC_GADS_CONV_LABEL_FORM;
          if (gadsId && label) {
            (window as any).gtag('event', 'conversion', { send_to: `${gadsId}/${label}` });
          }
        }
      } else {
        setState('error');
        setErrorMsg(result.error);
      }
    });
  };

  if (state === 'ok') {
    return (
      <div className="rounded-lg bg-white border border-gray-200 p-6 shadow-soft" role="status" aria-live="polite">
        <h3 className="text-brand-gold">We've got it.</h3>
        <p className="mt-2 text-brand-dark">A member of our clinical team will call you within the hour during opening hours.</p>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className="rounded-lg bg-white border border-gray-200 p-5 sm:p-6 shadow-soft"
      noValidate
    >
      <div className="space-y-3">
        <div>
          <label htmlFor={`${id}-name`} className="block text-sm font-medium text-brand-dark">Name</label>
          <input
            id={`${id}-name`} name="name" type="text" required autoComplete="name"
            className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-brand-dark placeholder:text-gray-600 focus:border-brand-gold min-h-12"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="block text-sm font-medium text-brand-dark">Phone</label>
          <input
            id={`${id}-phone`} name="phone" type="tel" required inputMode="tel" autoComplete="tel"
            className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-brand-dark placeholder:text-gray-600 focus:border-brand-gold min-h-12"
            placeholder="07..."
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="block text-sm font-medium text-brand-dark">Email</label>
          <input
            id={`${id}-email`} name="email" type="email" required inputMode="email" autoComplete="email"
            className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-brand-dark placeholder:text-gray-600 focus:border-brand-gold min-h-12"
            placeholder="you@example.com"
          />
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-xl bg-brand-gold hover:bg-brand-goldHover text-brand-dark font-semibold px-6 py-4 min-h-12 transition-colors disabled:opacity-60"
        >
          {pending ? 'Sending...' : 'Book Free Consultation'}
        </button>
        {state === 'error' && errorMsg && (
          <div role="alert" className="text-sm text-brand-goldHover">
            <p>{errorMsg}</p>
            <p className="mt-1">
              Call us directly on{' '}
              <a href={`tel:${site.phoneE164}`} className="font-medium underline underline-offset-4">
                {site.phoneDisplay}
              </a>
              .
            </p>
          </div>
        )}
        <p className="text-xs text-gray-600 text-center">We'll call you back within 1 hour during opening hours. No spam, no obligation.</p>
      </div>
    </form>
  );
}
