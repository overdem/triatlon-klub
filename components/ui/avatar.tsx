import { cn } from '@/lib/utils';

interface AvatarProps {
  initials: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeStyles = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
};

export function Avatar({ initials, color = 'bg-primary-500', size = 'md', className }: AvatarProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full font-semibold text-white flex-shrink-0',
        color,
        sizeStyles[size],
        className
      )}
      aria-label={initials}
    >
      {initials}
    </div>
  );
}
