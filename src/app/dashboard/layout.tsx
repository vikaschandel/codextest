import { redirect } from 'next/navigation';
import { DashboardShell } from '@/components/layout/dashboard-shell';
import { getServerUser } from '@/lib/auth/session';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = getServerUser();
  if (!user) redirect('/login');
  return <DashboardShell role={user.role}>{children}</DashboardShell>;
}
