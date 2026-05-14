import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WhyUs } from '@/components/WhyUs';
import { DripMenu } from '@/components/DripMenu';
import { LaserSection } from '@/components/LaserSection';
import { HowItWorks } from '@/components/HowItWorks';
import { Testimonials } from '@/components/Testimonials';
import { Faq } from '@/components/Faq';
import { AboutDoctor } from '@/components/AboutDoctor';
import { LocationMap } from '@/components/LocationMap';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { StickyMobileBar } from '@/components/StickyMobileBar';
import { WhatsAppFab } from '@/components/WhatsAppFab';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <DripMenu />
        <LaserSection />
        <HowItWorks />
        <Testimonials />
        <Faq />
        <AboutDoctor />
        <LocationMap />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileBar />
      <WhatsAppFab />
    </>
  );
}
