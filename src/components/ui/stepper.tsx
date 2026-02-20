import { cn } from '@/lib/utils/cn';

export function Stepper({ steps, active }: { steps: string[]; active: number }) {
  return (
    <ol className="flex flex-wrap gap-3">
      {steps.map((step, index) => (
        <li key={step} className={cn('rounded border px-3 py-1 text-xs', index <= active ? 'border-brand bg-blue-50 text-brand' : 'border-slate-300 text-slate-500')}>
          {index + 1}. {step}
        </li>
      ))}
    </ol>
  );
}
