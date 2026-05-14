import { z } from 'zod';

// Mobile: 07xxxxxxxxx (11 digits). Landline: 01/02/03 + 9 digits = 11 digits total.
// +44 equivalents: strip leading 0, prepend +44.
const ukPhone = /^(?:\+44|0)(?:7\d{9}|[1-3]\d{9})$/;

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(80),
  phone: z
    .string()
    .trim()
    .transform((s) => s.replace(/\s+/g, ''))
    .refine((s) => ukPhone.test(s), 'Please enter a valid UK phone number'),
  email: z.string().trim().toLowerCase().email('Please enter a valid email'),
  website: z.string().max(0, 'bot').default(''),
  submittedAt: z.number().refine((t) => Date.now() - t >= 1500, 'too fast'),
});

export type Lead = z.infer<typeof leadSchema>;
export type LeadInput = z.input<typeof leadSchema>;

export function formatPhone(raw: string): string {
  const cleaned = raw.replace(/\s+/g, '');
  if (cleaned.startsWith('+44')) return cleaned;
  if (cleaned.startsWith('0')) return '+44' + cleaned.slice(1);
  return cleaned;
}
