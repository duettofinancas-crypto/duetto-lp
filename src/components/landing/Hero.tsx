'use client';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative w-full overflow-hidden bg-background-dark text-primary-foreground"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="absolute top-6 left-4 sm:left-6 lg:left-8 z-10">
            <Logo textClassName="text-white"/>
        </div>
        <div className="flex flex-col items-center justify-center text-center min-h-screen pt-24 pb-20">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight">
              O Brasil formou uma geração de endividados. Você não precisa ser mais um número na estatística.
            </h1>
            <p className="mt-6 text-lg sm:text-xl max-w-3xl mx-auto text-primary-foreground/80">
              90% dos brasileiros nunca aprenderam a cuidar do próprio dinheiro. O resultado? Ansiedade, brigas e futuro incerto. O Duetto não é apenas uma ferramenta, é o seu grito de liberdade contra o caos financeiro.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="bg-white hover:bg-white/90 text-primary font-bold text-lg px-6 sm:px-10 py-6 rounded-lg shadow-lg shadow-white/20 transform hover:scale-105 transition-transform h-auto whitespace-normal text-center">
                <a href="#pricing">
                  Quero quebrar o ciclo agora
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
