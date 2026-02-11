import { Hero } from '@/components/landing/Hero';
import { PainPoint } from '@/components/landing/PainPoint';
import { Solution } from '@/components/landing/Solution';
import { SocialProof } from '@/components/landing/SocialProof';
import { Comparison } from '@/components/landing/Comparison';
import { Urgency } from '@/components/landing/Urgency';
import { FinalCta } from '@/components/landing/FinalCta';
import { Faq } from '@/components/landing/Faq';
import { Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <main>
        <PainPoint />
        <Solution />
        <SocialProof />
        <Comparison />
        <Urgency />
        <FinalCta />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
