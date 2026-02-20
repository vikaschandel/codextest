import { Pagination } from '@/components/ui/pagination';

export default function DashboardJobsPage() {
  return <section className="space-y-3"><h1 className="text-2xl font-bold">Job Applications</h1><p>Application timeline and saved jobs UI.</p><Pagination page={1} totalPages={8} /></section>;
}
