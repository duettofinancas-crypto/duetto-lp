import { Hero } from '@/components/landing/Hero';
import { Wound } from '@/components/landing/Wound';
import { LogicalSolution } from '@/components/landing/LogicalSolution';
import { ProductShowcase } from '@/components/landing/ProductShowcase';
import { Pricing } from '@/components/landing/Pricing';
import { Faq } from '@/components/landing/Faq';
import { Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <main>
        <Wound />
        <LogicalSolution />
        <ProductShowcase />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
