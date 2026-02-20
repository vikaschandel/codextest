import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  return (
    <main className="mx-auto max-w-4xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Job #{params.id}</h1>
      <Badge label="Open" tone="success" />
      <p>Role details, requirements, and company overview.</p>
      <Button>Apply now</Button>
    </main>
  );
}
