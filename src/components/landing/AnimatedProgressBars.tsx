'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const goals = [
  { name: 'Reserva de Emergência', progress: 85 },
  { name: 'Viagem dos Sonhos', progress: 60 },
  { name: 'Troca de Carro', progress: 75 },
];

export function AnimatedProgressBars() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="w-full max-w-4xl space-y-8 rounded-lg bg-background-dark p-8 sm:p-12 shadow-2xl">
      {goals.map((goal, index) => (
        <div key={index} className="space-y-3">
          <div className="flex justify-between items-end">
            <p className="font-medium text-primary-foreground">{goal.name}</p>
            {/* This could be an animated number if we wanted to add another library */}
            <p className="text-lg font-bold text-accent">{isInView ? goal.progress : 0}%</p>
          </div>
          <div className="h-4 w-full overflow-hidden rounded-full bg-primary/20">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={{ width: '0%' }}
              animate={{ width: isInView ? `${goal.progress}%` : '0%' }}
              transition={{ duration: 1.5, delay: index * 0.3, ease: 'easeOut' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
