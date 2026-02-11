import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function Faq() {
  const faqs = [
    {
      question: "Precisa estar em um relacionamento?",
      answer: "Não. Dá pra usar sozinho. Mas a mágica acontece a dois. 💜"
    },
    {
      question: "É app mesmo? Onde baixo?",
      answer: "É um PWA. Você salva na tela inicial do celular e ele funciona como app nativo. Sem ocupar espaço."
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
    <section className="py-16 sm:py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-foreground">
          Perguntas Frequentes
        </h2>
        <Accordion type="single" collapsible className="w-full bg-white p-4 rounded-lg shadow-md">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
