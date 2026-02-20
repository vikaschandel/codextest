import Link from 'next/link';
import { dashboardNav } from '@/lib/constants/navigation';
import { Role } from '@/lib/types';

export function DashboardShell({ role, children }: { role: Role; children: React.ReactNode }) {
  const menu = dashboardNav.filter((item) => !item.roles || item.roles.includes(role));

  return (
    <div className="grid min-h-screen md:grid-cols-[240px_1fr]">
      <aside className="border-r border-slate-200 bg-white p-4">
        <p className="mb-3 font-semibold">Dashboard</p>
        <nav className="space-y-1">
          {menu.map((item) => (
            <Link key={item.href} href={item.href} className="block rounded px-3 py-2 text-sm hover:bg-slate-100">{item.label}</Link>
          ))}
        </nav>
      </aside>
      <main className="p-4 md:p-6">{children}</main>
    </div>
  );
}
