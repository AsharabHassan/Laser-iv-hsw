export type LocationId = 'london' | 'glasgow';

export type SiteConfig = {
  location: LocationId;
  name: string;
  legalName: string;
  url: string;
  tagline: string;
  phoneDisplay: string;
  phoneE164: string;
  email: string;
  calendarUrl: string;
  city: string;
  cityDescriptor: string;
  postcodeArea: string;
  address: {
    streetName: string;
    streetAddress: string;
    displayLines: string[];
    addressLocality: string;
    postalCode: string;
    addressCountry: string;
    geo: { lat: number; lng: number };
  };
  mapEmbedSrc: string;
  doctor: {
    name: string;
    gmcNumber: string;
    bioShort: string;
  };
  hours: string;
  openingHoursSchema: string;
  reviewCount: number;
  reviewAverage: number;
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://harleystreetwellness.example';
const calendarFallback = process.env.NEXT_PUBLIC_GHL_CALENDAR_URL ?? 'https://api.leadconnectorhq.com/widget/booking/REPLACE_ME';

export const london: SiteConfig = {
  location: 'london',
  name: 'Harley Street Wellness',
  legalName: 'Harley Street Wellness Ltd',
  url: baseUrl,
  tagline: 'Doctor-led IV drips enhanced with laser therapy in central London',
  phoneDisplay: '020 4536 6000',
  phoneE164: '+442045366000',
  email: 'hello@harleystreetmedicalwellness.co.uk',
  calendarUrl: calendarFallback,
  city: 'London',
  cityDescriptor: 'central London',
  postcodeArea: 'EC1N',
  address: {
    streetName: 'Portpool Lane',
    streetAddress: '1-5 Portpool Lane',
    displayLines: [
      'London Medical Rooms',
      'Ground Floor',
      '1-5 Portpool Lane',
      'Chancery Lane',
      'London EC1N 7UU',
    ],
    addressLocality: 'London',
    postalCode: 'EC1N 7UU',
    addressCountry: 'GB',
    geo: { lat: 51.5209651718164, lng: -0.1144842235292171 },
  },
  mapEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.577590769762!2d-0.1144842235292171!3d51.5209651718164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b0b8241008f%3A0x81b5e10acd58ba8d!2sHarley%20Street%20Medics!5e0!3m2!1sen!2s!4v1778772685739!5m2!1sen!2s',
  doctor: {
    name: 'Dr. Ahmad',
    gmcNumber: 'GMC registered',
    bioShort: 'Founder and Medical Director of Harley Street Wellness.',
  },
  hours: 'Mon-Sat 9:00-19:00',
  openingHoursSchema: 'Mo-Sa 09:00-19:00',
  reviewCount: 0,
  reviewAverage: 0,
};

export const glasgow: SiteConfig = {
  location: 'glasgow',
  name: 'Harley Street Wellness',
  legalName: 'Harley Street Wellness Ltd',
  url: baseUrl,
  tagline: 'Doctor-led IV drips enhanced with laser therapy in Glasgow',
  phoneDisplay: '0141 488 8985',
  phoneE164: '+441414888985',
  email: 'hello@harleystreetmedicalwellness.co.uk',
  calendarUrl: calendarFallback,
  city: 'Glasgow',
  cityDescriptor: 'Glasgow city centre',
  postcodeArea: 'G1',
  address: {
    streetName: 'Ingram Street',
    streetAddress: '227 Ingram Street',
    displayLines: [
      '5th Floor, Ingram House',
      '227 Ingram Street',
      'Glasgow G1 1DA',
    ],
    addressLocality: 'Glasgow',
    postalCode: 'G1 1DA',
    addressCountry: 'GB',
    geo: { lat: 55.85987649999999, lng: -4.250974299999967 },
  },
  mapEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2239.160798942299!2d-4.250974299999967!3d55.85987649999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4888473b07208639%3A0x1ad5dc1b4f68112e!2sHarley%20Street%20Medics!5e0!3m2!1sen!2s!4v1778772653905!5m2!1sen!2s',
  doctor: {
    name: 'Dr. Ahmad',
    gmcNumber: 'GMC registered',
    bioShort: 'Founder and Medical Director of Harley Street Wellness.',
  },
  hours: 'Mon-Sat 9:00-19:00',
  openingHoursSchema: 'Mo-Sa 09:00-19:00',
  reviewCount: 0,
  reviewAverage: 0,
};

export const site = london;
