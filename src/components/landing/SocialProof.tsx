import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ShieldCheck, CircleDollarSign } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';


export function SocialProof() {
  const coupleImage = PlaceHolderImages.find(p => p.id === 'couple-testimonial')!;

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-white shadow-xl">
          <CardContent className="p-8 sm:p-12">
            <blockquote className="text-center">
              <p className="text-xl sm:text-2xl font-medium text-foreground">
                "A gente usava Excel, mas sempre um esquecia de preencher. No Duetto, os dois veem tudo na hora. Acabou a briga pelo cartão."
              </p>
              <footer className="mt-8">
                <div className="flex items-center justify-center gap-4">
                  <Avatar>
                    <AvatarImage src={coupleImage.imageUrl} alt={coupleImage.description} data-ai-hint={coupleImage.imageHint} />
                    <AvatarFallback>AL</AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <p className="font-bold text-foreground">Ana e Leo</p>
                    <p className="text-sm text-muted-foreground">usuários há 2 meses</p>
                  </div>
                </div>
              </footer>
            </blockquote>
          </CardContent>
        </Card>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md">
            <ShieldCheck className="h-10 w-10 text-primary" />
            <div>
              <p className="font-bold text-foreground">7 dias de garantia incondicional</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md">
            <CircleDollarSign className="h-10 w-10 text-primary" />
            <div>
              <p className="font-bold text-foreground">Acesso vitalício • 1x R$19,90</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
