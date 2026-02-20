import { SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn('focus-ring w-full rounded-lg border border-slate-300 px-3 py-2 text-sm', className)} {...props} />;
}
