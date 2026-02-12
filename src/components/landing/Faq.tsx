'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';

export function Faq() {
  const faqs = [
    {
      question: "Não tenho tempo",
      answer: "O Duetto foi feito para ser preenchido em 5 minutos semanais."
    },
    {
      question: "Sou ruim com planilhas",
      answer: "A interface é intuitiva, como um app, não como o Excel chato."
    },
    {
      question: "Meus dados estão seguros?",
      answer: "Não acessamos sua conta bancária. Você informa manualmente. Tudo criptografado."
    },
    {
      question: "E se eu não gostar?",
      answer: "7 dias de garantia incondicional. Pedimos reembolso e devolvemos 100%."
    }
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="py-16 sm:py-24 bg-background"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-foreground">
          Ainda tem dúvidas?
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index} className="bg-white p-2 rounded-lg mb-4 shadow-sm">
              <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline px-4">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground px-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </motion.section>
  );
}
