import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WhyUs } from '@/components/WhyUs';
import { ClinicPictures } from '@/components/ClinicPictures';
import { DripMenu } from '@/components/DripMenu';
import { LaserSection } from '@/components/LaserSection';
import { InClinicVsMobile } from '@/components/InClinicVsMobile';
import { Financing } from '@/components/Financing';
import { HowItWorks } from '@/components/HowItWorks';
import { TeamSection } from '@/components/TeamSection';
import { Testimonials } from '@/components/Testimonials';
import { Faq } from '@/components/Faq';
import { LocationMap } from '@/components/LocationMap';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { StickyMobileBar } from '@/components/StickyMobileBar';
import { buildMedicalBusinessSchema, buildFaqSchema, buildProcedureSchemas } from '@/lib/schema';
import { glasgow } from '@/lib/content/site';
import { team } from '@/lib/content/team';
import { drips } from '@/lib/content/drips';
import { getFaq } from '@/lib/content/faq';

const glasgowTeam = team.filter((d) =>
  d.name === 'Dr. Ahmad' || d.name === 'Dr. Ayda Soltanzadeh'
);
const glasgowFaq = getFaq(glasgow, glasgowTeam);

export const metadata: Metadata = {
  title: 'Harley Street Wellness Glasgow - IV Drips + Laser Therapy',
  description:
    'Doctor-led IV drips and optional intravenous laser therapy in Glasgow. GMC-registered doctors, drips from £150, add laser for +£195.',
  openGraph: {
    title: 'IV Drips + Laser Therapy in Glasgow - Harley Street Wellness',
    description:
      'Doctor-led IV drips and optional IV laser therapy in Glasgow. GMC-registered doctors. Free consultation.',
    type: 'website',
  },
  alternates: { canonical: '/glasgow' },
};

export default function GlasgowPage() {
  const schemas = [
    buildMedicalBusinessSchema(glasgow),
    buildFaqSchema(glasgowFaq),
    ...buildProcedureSchemas(drips),
  ];
  return (
    <>
      <Header site={glasgow} homeHref="/glasgow" />
      <main>
        <Hero site={glasgow} />
        <WhyUs site={glasgow} />
        <ClinicPictures site={glasgow} />
        <LaserSection />
        <DripMenu />
        <Financing />
        <InClinicVsMobile site={glasgow} />
        <HowItWorks site={glasgow} />
        <TeamSection team={glasgowTeam} />
        <Testimonials />
        <Faq items={glasgowFaq} />
        <LocationMap site={glasgow} />
        <FinalCta site={glasgow} />
      </main>
      <Footer site={glasgow} />
      <StickyMobileBar site={glasgow} />
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}
