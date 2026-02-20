import Link from 'next/link';
import { Table } from '@/components/ui/table';

export default function PaymentsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Payments</h1>
      <p>Summary: Expert support ticket payment pending.</p>
      <Link href="/payment/success" className="text-brand underline">Redirect to gateway (mock)</Link>
      <Table headers={['Transaction', 'Amount', 'Status']} rows={[["TX-001", '$49', 'Success']]} />
    </div>
  );
}
