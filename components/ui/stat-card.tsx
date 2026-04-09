import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: string;
  change?: number;
  changeLabel?: string;
  accentColor?: string;
}

export function StatCard({
  label,
  value,
  icon,
  change,
  changeLabel,
  accentColor = 'text-primary-600 bg-primary-50',
}: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-500 truncate">{label}</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
          {change !== undefined && (
            <p className={cn('mt-1 text-xs font-medium', isPositive ? 'text-success' : 'text-danger')}>
              {isPositive ? '+' : ''}{change}%{' '}
              <span className="text-gray-500 font-normal">{changeLabel}</span>
            </p>
          )}
        </div>
        <div className={cn('flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-xl ml-3', accentColor)}>
          {icon}
        </div>
      </div>
    </div>
  );
}
