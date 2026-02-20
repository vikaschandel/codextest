import Link from 'next/link';
import { Bell } from 'lucide-react';
import { publicNav } from '@/lib/constants/navigation';
import { Badge } from '@/components/ui/badge';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-bold text-brand">JobTrain Hub</Link>
        <nav className="hidden gap-4 md:flex">
          {publicNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-slate-700 hover:text-brand">{item.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button aria-label="Open notifications" className="rounded p-2 hover:bg-slate-100"><Bell size={18} /></button>
          <Badge label="3 unread" tone="warning" />
          <Link href="/login" className="text-sm">Login</Link>
        </div>
      </div>
    </header>
  );
}
