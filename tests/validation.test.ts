import { describe, it, expect } from 'vitest';
import { leadSchema, formatPhone } from '@/lib/validation';

describe('leadSchema', () => {
  it('accepts a valid UK mobile, name, and email', () => {
    const result = leadSchema.safeParse({
      name: 'Jane Smith',
      phone: '07700900123',
      email: 'jane@example.co.uk',
      website: '',
      submittedAt: Date.now() - 3000,
    });
    expect(result.success).toBe(true);
  });

  it('accepts a +44 mobile', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '+447700900123', email: 'j@e.com', website: '', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(true);
  });

  it('rejects a short name', () => {
    const r = leadSchema.safeParse({
      name: 'J', phone: '07700900123', email: 'j@e.com', website: '', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(false);
  });

  it('rejects a non-UK phone like 12345', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '12345', email: 'j@e.com', website: '', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(false);
  });

  it('rejects an invalid email', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '07700900123', email: 'not-an-email', website: '', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(false);
  });

  it('rejects when honeypot field is filled (bot)', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '07700900123', email: 'j@e.com', website: 'http://spam.example', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(false);
  });

  it('rejects when submitted in under 1500ms (likely bot)', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '07700900123', email: 'j@e.com', website: '', submittedAt: Date.now() - 500,
    });
    expect(r.success).toBe(false);
  });
});

describe('formatPhone', () => {
  it('normalises 07700900123 to +447700900123', () => {
    expect(formatPhone('07700900123')).toBe('+447700900123');
  });
  it('keeps a +44 number as-is, stripping spaces', () => {
    expect(formatPhone('+44 7700 900123')).toBe('+447700900123');
  });
});
