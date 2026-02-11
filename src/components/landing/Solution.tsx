import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PiggyBank, PartyPopper, Rocket } from 'lucide-react';

export function Solution() {
  const pots = [
    {
      title: 'Necessidades (50%)',
      description: 'Aluguel, luz, mercado, internet.',
      colorClass: 'border-pot-needs text-pot-needs',
      bgColorClass: 'bg-pot-needs/10',
      icon: <PiggyBank className="h-8 w-8" />,
    },
    {
      title: 'Lazer (30%)',
      description: 'Cinema, ifood, viagem, drinks.',
      colorClass: 'border-pot-wants text-pot-wants',
      bgColorClass: 'bg-pot-wants/10',
      icon: <PartyPopper className="h-8 w-8" />,
    },
    {
      title: 'Futuro (20%)',
      description: 'Reserva, investimentos, sonhos.',
      colorClass: 'border-pot-future text-pot-future',
      bgColorClass: 'bg-pot-future/10',
      icon: <Rocket className="h-8 w-8" />,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Seu dinheiro dividido em potes. Automaticamente.
          </h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {pots.map((pot) => (
            <Card key={pot.title} className={`text-center shadow-lg ${pot.bgColorClass} ${pot.colorClass} border-2`}>
              <CardHeader>
                <div className={`mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-white`}>
                  {pot.icon}
                </div>
                <CardTitle className="mt-4 text-2xl font-bold">{pot.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{pot.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-12 text-center text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
          Ganhou? Entrou no pote. Gastou? Saiu do pote. Os dois veem o saldo na mesma tela.
        </p>
      </div>
    </section>
  );
}
