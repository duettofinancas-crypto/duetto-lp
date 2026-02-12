import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, textClassName }: { className?: string, textClassName?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="p-1.5 rounded-lg">
        {/* The textClassName (e.g., 'text-white') will set the stroke color. fill='none' and strokeWidth=2 makes it an outline icon. */}
        <Heart className={cn(textClassName)} size={24} strokeWidth={2} fill="none" />
      </div>
      <span className={cn('text-3xl font-bold', textClassName)}>Duetto</span>
    </div>
  );
}
