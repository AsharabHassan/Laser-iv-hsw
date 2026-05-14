'use server';

import { leadSchema, formatPhone } from '@/lib/validation';
import type { LocationId } from '@/lib/content/site';

export type LeadSource = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  page: string;
  referrer?: string;
};

export type SubmitInput = {
  name: string;
  phone: string;
  email: string;
  website: string;
  submittedAt: number;
  source: LeadSource;
};

export type SubmitResult = { ok: true } | { ok: false; error: string };

function resolveLocation(page: string): LocationId {
  return page.startsWith('/glasgow') ? 'glasgow' : 'london';
}

function webhookFor(location: LocationId): string | undefined {
  if (location === 'glasgow') return process.env.GHL_WEBHOOK_URL_GLASGOW;
  return process.env.GHL_WEBHOOK_URL_LONDON;
}

export async function submitLead(input: SubmitInput): Promise<SubmitResult> {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: 'Please check the form and try again.' };
  }

  const location = resolveLocation(input.source.page);
  const webhookUrl = webhookFor(location);
  if (!webhookUrl) {
    return { ok: false, error: 'Form is temporarily unavailable. Please call us.' };
  }

  const payload = {
    name: parsed.data.name,
    phone: formatPhone(parsed.data.phone),
    email: parsed.data.email,
    submittedAt: new Date(parsed.data.submittedAt).toISOString(),
    location,
    ...input.source,
  };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });
    if (!res.ok) return { ok: false, error: 'Submission failed. Please call us.' };
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error. Please call us.' };
  }
}
