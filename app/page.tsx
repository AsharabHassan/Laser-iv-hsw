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
import { drips } from '@/lib/content/drips';
import { faq } from '@/lib/content/faq';

export default function Page() {
  const schemas = [
    buildMedicalBusinessSchema(),
    buildFaqSchema(faq),
    ...buildProcedureSchemas(drips),
  ];
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <ClinicPictures />
        <LaserSection />
        <DripMenu />
        <Financing />
        <InClinicVsMobile />
        <HowItWorks />
        <TeamSection />
        <Testimonials />
        <Faq />
        <LocationMap />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileBar />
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
