'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils/cn';

export function Tabs({ items }: { items: { key: string; label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(items[0]?.key);
  const current = items.find((item) => item.key === active);
  return (
    <div>
      <div className="mb-3 flex gap-2">
        {items.map((item) => (
          <button key={item.key} onClick={() => setActive(item.key)} className={cn('rounded px-3 py-2 text-sm', active === item.key ? 'bg-brand text-white' : 'bg-slate-200')}>
            {item.label}
          </button>
        ))}
      </div>
      <div>{current?.content}</div>
    </div>
  );
}
