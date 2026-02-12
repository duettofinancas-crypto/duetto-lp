'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Target, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ProductShowcase() {
  const mockupImage = PlaceHolderImages.find(p => p.id === 'duetto-mockup')!;

  const features = [
    {
      icon: <Eye className="h-8 w-8 text-primary" />,
      title: 'Clareza Absoluta',
      description: 'Veja todo o seu fluxo financeiro em uma única tela.',
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: 'Metas Reais',
      description: 'Defina objetivos de compra (carro, casa, viagem) e veja a barra de progresso encher.',
    },
    {
      icon: <BarChart2 className="h-8 w-8 text-primary" />,
      title: 'Efeito Juros Compostos',
      description: 'Pare de pagar juros e comece a receber. O Duetto te ajuda a sobrar dinheiro para investir.',
    },
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="py-16 sm:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Simples. Visual. Poderoso.
          </h2>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="text-center shadow-lg border-transparent hover:border-primary transition-all hover:shadow-primary/10">
                <CardHeader>
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-primary/10">
                    {feature.icon}
                  </div>
                  <CardTitle className="mt-4 text-xl font-bold text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="flex justify-center mt-16">
            <div className="relative w-full max-w-4xl h-[300px] sm:h-[500px] lg:h-[600px]">
              <Image
                src={mockupImage.imageUrl}
                alt={mockupImage.description}
                fill
                className="object-contain drop-shadow-2xl rounded-lg"
                data-ai-hint={mockupImage.imageHint.replace('phone app', 'dashboard finance')}
              />
            </div>
          </div>
      </div>
    </motion.section>
  );
}
