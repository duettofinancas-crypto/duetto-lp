import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const mockupImage = PlaceHolderImages.find(p => p.id === 'duetto-mockup')!;

  return (
    <section className="relative w-full overflow-hidden bg-primary text-primary-foreground">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="absolute top-6 left-4 sm:left-6 lg:left-8 z-10">
            <Logo textClassName="text-white"/>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-32">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              O fim das brigas por dinheiro no seu relacionamento.
            </h1>
            <p className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 text-primary-foreground/80">
              Organize suas finanças a dois com a regra 50/30/20. Sem planilha, sem susto, sem culpa.
            </p>
            <div className="mt-10 flex justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg px-8 py-6 rounded-xl shadow-lg transform hover:scale-105 transition-transform h-auto">
                <a href="https://pay.kirvano.com/48d8c46e-dfcb-46aa-8e38-0159772749f2" target="_blank" rel="noopener noreferrer">
                  QUERO ACESSO VITALÍCIO – R$19,90
                </a>
              </Button>
            </div>
          </div>
          <div className="flex justify-center row-start-1 lg:row-start-auto">
            <div className="relative w-[250px] h-[500px] sm:w-[300px] sm:h-[600px] lg:w-[350px] lg:h-[700px]">
              <Image
                src={mockupImage.imageUrl}
                alt={mockupImage.description}
                fill
                className="object-contain drop-shadow-2xl"
                priority
                data-ai-hint={mockupImage.imageHint}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
