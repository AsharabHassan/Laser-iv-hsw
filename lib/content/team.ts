export type TeamMember = {
  name: string;
  role: string;
  registration: string;
  bio: string;
  image: string;
  imageAlt: string;
};

export const team: TeamMember[] = [
  {
    name: 'Dr. Ahmad',
    role: 'Medical Director',
    registration: 'GMC Registered',
    bio: 'Founder and Medical Director of Harley Street Wellness. Dr. Ahmad leads the clinic team across aesthetic and regenerative medicine, with a focus on careful protocols and consistently high patient care.',
    image: '/images/dr_ahmad_v2.webp',
    imageAlt: 'Portrait of Dr. Ahmad, Medical Director',
  },
  {
    name: 'Dr. Humaira Fasial',
    role: 'Wellness Physician',
    registration: 'GMC Registered',
    bio: 'Dr. Humaira specialises in metabolic health and personalised wellness programmes, combining conventional medicine with nutritional and lifestyle interventions.',
    image: '/images/dr_humera_v2.webp',
    imageAlt: 'Portrait of Dr. Humaira Fasial, Wellness Physician',
  },
  {
    name: 'Dr. Ayda Soltanzadeh',
    role: 'Wellness Consultant',
    registration: 'GMC Registered',
    bio: 'Dr. Ayda Soltanzadeh is a Wellness Consultant with several years of experience in optimising patient health and vitality through personalised wellness strategies.',
    image: '/images/dr-ayda-soltanzadeh.webp',
    imageAlt: 'Portrait of Dr. Ayda Soltanzadeh, Wellness Consultant',
  },
  {
    name: 'Dr. Mazhar Khan',
    role: 'Wellness Consultant',
    registration: 'GMC Registered',
    bio: 'Dr. Khan is a Wellness Consultant with 23 years of clinical expertise, dedicated to comprehensive and personalised care.',
    image: '/images/dr-mazhar-khan.jpg',
    imageAlt: 'Portrait of Dr. Mazhar Khan, Wellness Consultant',
  },
];
