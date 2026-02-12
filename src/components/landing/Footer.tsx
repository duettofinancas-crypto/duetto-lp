import { Logo } from '@/components/Logo';
import { Mail, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 bg-background-dark text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div className="flex justify-center md:justify-start">
              <Logo textClassName="text-white"/>
            </div>
            <p className="mt-2 text-primary-foreground/80">Seu grito de liberdade contra o caos financeiro.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-6 text-sm">
             <a href="mailto:duettofinancas@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Mail className="h-5 w-5" />
              duettofinancas@gmail.com
            </a>
            <a href="https://www.instagram.com/duettofinancas" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Instagram className="h-5 w-5" />
              @duettofinancas
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Duetto. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
