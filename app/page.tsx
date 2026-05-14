import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WhyUs } from '@/components/WhyUs';
import { DripMenu } from '@/components/DripMenu';
import { LaserSection } from '@/components/LaserSection';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <DripMenu />
        <LaserSection />
      </main>
    </>
  );
}
