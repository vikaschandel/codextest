import { Table } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function DashboardOverview() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Overview</h1>
      <Table headers={['Module', 'Status']} rows={[["Applications", <Badge key="1" label="3 Active" tone="success" />], ["Tickets", <Badge key="2" label="1 Pending" tone="warning" />]]} />
    </section>
  );
}
