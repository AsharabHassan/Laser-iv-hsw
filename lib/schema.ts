import { site as defaultSite, type SiteConfig } from '@/lib/content/site';
import type { Drip } from '@/lib/content/drips';
import type { FaqItem } from '@/lib/content/faq';

export function buildMedicalBusinessSchema(site: SiteConfig = defaultSite) {
  const base: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    name: site.name,
    url: site.url,
    telephone: site.phoneE164,
    email: site.email,
    image: `${site.url}/og.jpg`,
    priceRange: '£££',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.addressLocality,
      postalCode: site.address.postalCode,
      addressCountry: site.address.addressCountry,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.address.geo.lat, longitude: site.address.geo.lng },
    openingHours: site.openingHoursSchema,
  };
  if (site.reviewCount >= 5 && site.reviewAverage > 0) {
    base.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: site.reviewAverage,
      reviewCount: site.reviewCount,
    };
  }
  return base;
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function buildProcedureSchemas(items: Drip[]) {
  return items.map((d) => ({
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: d.name,
    procedureType: 'IV Therapy',
    description: d.blurb,
    offers: {
      '@type': 'Offer',
      price: d.price,
      priceCurrency: 'GBP',
      availability: 'https://schema.org/InStock',
    },
  }));
}
