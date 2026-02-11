import { HeartCrack } from 'lucide-react';

export function PainPoint() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <HeartCrack className="mx-auto h-16 w-16 text-primary" strokeWidth={1.5} />
        <h2 className="mt-8 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Vocês já discutiram por dinheiro esse mês?
        </h2>
        <p className="mt-4 text-lg sm:text-xl text-muted-foreground">
          Se a resposta é sim, você não precisa de mais controle. Precisa de mais clareza.
        </p>
      </div>
    </section>
  );
}
