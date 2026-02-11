import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, textClassName }: { className?: string, textClassName?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="bg-primary-foreground p-1.5 rounded-lg">
        <Heart className="text-primary fill-primary" size={24} />
      </div>
      <span className={cn('text-3xl font-bold', textClassName)}>Duetto</span>
    </div>
  );
}
