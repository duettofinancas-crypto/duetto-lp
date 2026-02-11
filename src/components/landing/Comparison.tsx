import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { XCircle, CheckCircle, Heart, Frown } from 'lucide-react';

export function Comparison() {
  const planilhaPoints = [
    "Alguém esquece de preencher",
    "Fórmula quebra",
    "Um controla o outro",
  ];
  const duettoPoints = [
    "Potes automáticos",
    "Os dois enxergam igual",
    "Paz no fim do mês",
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Planilha vs Duetto
          </h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="border-destructive/50 bg-destructive/5">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2 text-destructive">
                <Frown size={28} /> Planilha
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {planilhaPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <XCircle className="h-6 w-6 text-destructive mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{point}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2 text-primary">
                 <Heart size={28} className="fill-primary"/> Duetto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {duettoPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
