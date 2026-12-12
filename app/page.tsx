import { Hero } from '@/components/sections/Hero';
import { Stages } from '@/components/sections/Stages';
import { Services } from '@/components/sections/Services';
import { CalculatorsSection } from '@/components/sections/Calculators';
import { WhyLaura } from '@/components/sections/WhyLaura';
import { AboutLaura } from '@/components/sections/AboutLaura';
import { Process } from '@/components/sections/Process';
import { Testimonials } from '@/components/sections/Testimonials';
import { CtaBand } from '@/components/sections/CtaBand';
import { News } from '@/components/sections/News';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stages />
      <Services />
      <AboutLaura />
      <CalculatorsSection />
      <WhyLaura />
      <Process />
      <Testimonials />
      <CtaBand />
      <News />
      <Contact />
    </>
  );
}
