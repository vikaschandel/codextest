import { Button } from '@/components/ui/button';
import { Stepper } from '@/components/ui/stepper';

export default function TrainingDetailPage({ params }: { params: { id: string } }) {
  return (
    <main className="mx-auto max-w-4xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Course: {params.id}</h1>
      <Stepper steps={['Enroll', 'In Progress', 'Completed', 'Certificate']} active={2} />
      <Button>Download Certificate</Button>
    </main>
  );
}
