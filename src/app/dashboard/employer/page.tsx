import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table } from '@/components/ui/table';

export default function EmployerPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Employer Dashboard</h1>
      <div className="rounded-xl bg-white p-4"><h2 className="font-semibold">Company profile</h2><Input placeholder="Company name" aria-label="Company name" /><Button className="mt-3">Upload logo</Button></div>
      <Table headers={['Job', 'Applicants', 'Actions']} rows={[["Frontend Engineer", '12', <Button key="b" className="bg-slate-700">Manage</Button>]]} />
    </section>
  );
}
