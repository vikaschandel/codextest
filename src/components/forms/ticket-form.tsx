'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Stepper } from '@/components/ui/stepper';

const schema = z.object({
  subject: z.string().min(5),
  details: z.string().min(15)
});

type FormValues = z.infer<typeof schema>;

export function TicketForm() {
  const { register, handleSubmit } = useForm<FormValues>({ resolver: zodResolver(schema) });

  return (
    <form className="space-y-4 rounded-xl bg-white p-4" onSubmit={handleSubmit(console.log)}>
      <Stepper steps={['Create', 'Payment', 'Submit']} active={1} />
      <Input placeholder="Ticket subject" {...register('subject')} aria-label="Ticket subject" />
      <textarea className="focus-ring min-h-24 w-full rounded-lg border border-slate-300 p-3 text-sm" {...register('details')} aria-label="Ticket details" />
      <Button>Proceed to payment</Button>
    </form>
  );
}
