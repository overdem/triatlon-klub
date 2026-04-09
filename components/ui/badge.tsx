import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'gray' | 'primary';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-success-light text-green-800',
  warning: 'bg-warning-light text-amber-800',
  danger: 'bg-danger-light text-red-800',
  info: 'bg-info-light text-blue-800',
  gray: 'bg-gray-100 text-gray-700',
  primary: 'bg-primary-100 text-primary-700',
};

export function Badge({ variant = 'gray', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function PaymentStatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; variant: BadgeVariant }> = {
    completed: { label: 'Ödendi', variant: 'success' },
    pending: { label: 'Bekliyor', variant: 'warning' },
    overdue: { label: 'Gecikmiş', variant: 'danger' },
    failed: { label: 'Başarısız', variant: 'danger' },
  };
  const { label, variant } = config[status] ?? { label: status, variant: 'gray' };
  return <Badge variant={variant}>{label}</Badge>;
}

export function LevelBadge({ level }: { level: string }) {
  const config: Record<string, { label: string; variant: BadgeVariant }> = {
    beginner: { label: 'Başlangıç', variant: 'gray' },
    intermediate: { label: 'Orta', variant: 'info' },
    advanced: { label: 'İleri', variant: 'primary' },
    elite: { label: 'Elite', variant: 'success' },
  };
  const { label, variant } = config[level] ?? { label: level, variant: 'gray' };
  return <Badge variant={variant}>{label}</Badge>;
}
