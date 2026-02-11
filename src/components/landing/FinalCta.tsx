import { Button } from '@/components/ui/button';
import { Lock } from 'lucide-react';

export function FinalCta() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg px-8 py-6 rounded-xl shadow-lg transform hover:scale-105 transition-transform w-full sm:w-auto h-auto">
          <a href="https://pay.kirvano.com/48d8c46e-dfcb-46aa-8e38-0159772749f2" target="_blank" rel="noopener noreferrer">
            SIM, QUERO ACESSO VITALÍCIO – R$19,90
          </a>
        </Button>
        <p className="mt-6 text-sm text-muted-foreground flex items-center justify-center gap-2">
          7 dias de garantia. Se não gostar, devolvemos 100%. Pagamento 100% seguro via Kirvano <Lock className="h-4 w-4" />
        </p>
      </div>
    </section>
  );
}
