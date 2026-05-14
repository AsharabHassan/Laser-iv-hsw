import { describe, it, expect } from 'vitest';
import { buildMedicalBusinessSchema, buildFaqSchema, buildProcedureSchemas } from '@/lib/schema';
import { drips } from '@/lib/content/drips';
import { faq } from '@/lib/content/faq';

describe('schema builders', () => {
  it('builds LocalBusiness/MedicalBusiness JSON-LD with address + telephone', () => {
    const s = buildMedicalBusinessSchema();
    expect(s['@context']).toBe('https://schema.org');
    expect(s['@type']).toContain('MedicalBusiness');
    expect(s.telephone).toBeTruthy();
    expect((s.address as any).addressLocality).toBe('London');
  });

  it('omits aggregateRating when there are zero reviews', () => {
    const s = buildMedicalBusinessSchema();
    expect((s as any).aggregateRating).toBeUndefined();
  });

  it('builds FAQPage with all items', () => {
    const s = buildFaqSchema(faq);
    expect(s['@type']).toBe('FAQPage');
    expect(s.mainEntity).toHaveLength(faq.length);
    expect(s.mainEntity[0].name).toBe(faq[0].q);
  });

  it('builds MedicalProcedure entries for each priced drip', () => {
    const ss = buildProcedureSchemas(drips);
    expect(ss.length).toBe(drips.length);
    expect(ss[0]['@type']).toBe('MedicalProcedure');
    expect(ss[0].name).toBeTruthy();
  });
});
