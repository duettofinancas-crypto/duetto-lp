import { Zap, Gift } from 'lucide-react';

export function Urgency() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="flex items-center justify-center gap-3">
          <Zap className="h-8 w-8 text-yellow-500 fill-yellow-400" />
          <p className="text-lg sm:text-xl font-medium text-foreground">
            Preço de lançamento válido pelos próximos 7 dias. Depois vira assinatura mensal.
          </p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Gift className="h-8 w-8 text-primary" />
          <p className="text-lg sm:text-xl font-medium text-foreground">
            Acesso vitalício liberado para as primeiras 1.000 famílias.
          </p>
        </div>
      </div>
    </section>
  );
}
