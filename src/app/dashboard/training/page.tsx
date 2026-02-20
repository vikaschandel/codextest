import { Stepper } from '@/components/ui/stepper';

export default function DashboardTrainingPage() {
  return <section className="space-y-3"><h1 className="text-2xl font-bold">Training Progress</h1><Stepper steps={['Enroll', 'Module 1', 'Module 2', 'Certificate']} active={1} /></section>;
}
