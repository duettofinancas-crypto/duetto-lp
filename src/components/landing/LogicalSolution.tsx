'use client';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export function LogicalSolution() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="py-16 sm:py-24 bg-secondary"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Você precisa de um 'Gerente' que trabalhe 24h por dia.
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Grandes empresas não operam no 'eu acho'. Elas operam com dados. Por que sua vida, que é seu maior empreendimento, seria diferente?
          </p>
        </div>
        <div className="mt-12 text-left bg-white p-8 rounded-lg shadow-lg">
            <p className="text-lg text-foreground font-medium">O Duetto foi desenhado para ser esse Gerente. Ele organiza o caos, categoriza o invisível e te mostra exatamente:</p>
            <ul className="mt-6 space-y-4 text-lg text-muted-foreground">
                <li className="flex items-start">
                    <span className="text-primary font-bold mr-3">1.</span>
                    <span>Onde você está errando.</span>
                </li>
                <li className="flex items-start">
                    <span className="text-primary font-bold mr-3">2.</span>
                    <span>Quanto você pode gastar sem culpa.</span>
                </li>
                <li className="flex items-start">
                    <span className="text-primary font-bold mr-3">3.</span>
                    <span>Quanto falta para sua liberdade financeira.</span>
                </li>
            </ul>
        </div>
      </div>
    </motion.section>
  );
}
