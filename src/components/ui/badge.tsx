import { cn } from '@/lib/utils/cn';

export function Badge({ label, tone = 'default' }: { label: string; tone?: 'default' | 'success' | 'warning' }) {
  return <span className={cn('rounded-full px-2 py-1 text-xs font-medium', tone === 'success' && 'bg-emerald-100 text-emerald-700', tone === 'warning' && 'bg-amber-100 text-amber-700', tone === 'default' && 'bg-slate-200 text-slate-700')}>{label}</span>;
}
