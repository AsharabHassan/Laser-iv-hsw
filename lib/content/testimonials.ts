export type PatientExperience = {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
};

export const testimonials: PatientExperience[] = [
  {
    title: 'Clear medical screening',
    body: 'Patients start with a consultation so the team can review goals, medical history and contraindications before prescribing treatment.',
    image: '/images/private-consultation.png',
    imageAlt: 'Doctor-led consultation in a private clinic room',
  },
  {
    title: 'Private treatment rooms',
    body: 'Appointments are designed to feel calm and discreet, with the equipment prepared before the patient arrives.',
    image: '/images/hero-treatment-suite.png',
    imageAlt: 'Premium IV therapy room prepared for treatment',
  },
  {
    title: 'Laser-enhanced plans',
    body: 'When clinically appropriate, IV laser therapy can be added to a drip or booked as a standalone course.',
    image: '/images/laser-infusion-detail.png',
    imageAlt: 'Intravenous laser therapy equipment with coloured wavelength lights',
  },
];
