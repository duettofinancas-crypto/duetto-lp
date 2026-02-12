'use client';
import { motion } from 'framer-motion';

export function Wound() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="py-16 sm:py-24 bg-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          A culpa não é do seu salário (e nem sua).
        </h2>
        <div className="mt-6 text-lg sm:text-xl text-muted-foreground space-y-6">
          <p>
            Passamos 15 anos na escola aprendendo a calcular a área de um triângulo, mas <strong>0 minutos</strong> aprendendo a multiplicar nosso patrimônio.
          </p>
          <p>
            Você trabalha duro, ganha seu dinheiro, mas no dia 30, ele parece desaparecer. Isso não é falta de dinheiro. <strong>É falta de MÉTODO.</strong> Sem um sistema visual e claro, seu cérebro entra no modo de sobrevivência, gastando tudo o que vê pela frente.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
