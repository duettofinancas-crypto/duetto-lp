'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export function Pricing() {
  return (
    <motion.section 
      id="pricing"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="py-16 sm:py-24 bg-background-dark text-primary-foreground"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Quanto custa a sua paz de espírito?
        </h2>
        <p className="mt-4 text-lg sm:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
          Uma pizza no fim de semana custa R$ 80,00. O descontrole financeiro custa milhares de reais em juros e oportunidades perdidas todos os anos.
          <br/>
          <span className="font-bold">O Duetto custa menos que o erro de não tê-lo.</span>
        </p>

        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            <Card className="mt-12 bg-white/5 border-primary/50 text-left max-w-md mx-auto shadow-2xl shadow-primary/10">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold text-white">Acesso Vitalício Duetto</CardTitle>
                    <CardDescription className="text-primary-foreground/70 pt-2">
                        Pague uma vez, use para sempre. Inclui todas as futuras atualizações.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <span className="text-5xl font-extrabold text-white">R$19,90</span>
                        <span className="text-lg text-primary-foreground/60"> / pagamento único</span>
                    </div>
                    <Button asChild size="lg" className="w-full bg-white hover:bg-white/90 text-primary font-bold text-lg px-6 sm:px-8 py-6 rounded-lg shadow-lg shadow-white/20 transform hover:scale-105 transition-transform h-auto whitespace-normal text-center">
                        <a href="https://pay.kirvano.com/48d8c46e-dfcb-46aa-8e38-0159772749f2" target="_blank" rel="noopener noreferrer">
                            Garantir meu acesso vitalício ao Duetto
                        </a>
                    </Button>
                     <p className="mt-6 text-xs text-primary-foreground/60 flex items-center justify-center gap-2">
                        7 dias de garantia. Pagamento 100% seguro via Kirvano <Lock className="h-3 w-3" />
                    </p>
                </CardContent>
            </Card>
        </motion.div>
      </div>
    </motion.section>
  );
}
