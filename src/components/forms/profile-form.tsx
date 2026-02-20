'use client';

import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const schema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(8),
  skills: z.string().min(2),
  education: z.string().min(2),
  experience: z.string().min(2)
});

type FormValues = z.infer<typeof schema>;

export function ProfileForm() {
  const { register, watch, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', phone: '', skills: '', education: '', experience: '' }
  });

  const values = watch();
  const progress = useMemo(() => {
    const filled = Object.values(values).filter(Boolean).length;
    return Math.round((filled / 5) * 100);
  }, [values]);

  return (
    <form className="space-y-3 rounded-xl bg-white p-4 shadow-sm" onSubmit={handleSubmit(console.log)}>
      <h3 className="text-lg font-semibold">Candidate Profile Builder</h3>
      <p className="text-sm">Completion: {progress}%</p>
      <Input placeholder="Full name" {...register('fullName')} aria-label="Full name" />
      <Input placeholder="Phone" {...register('phone')} aria-label="Phone" />
      <Input placeholder="Skills (comma separated tags)" {...register('skills')} aria-label="Skills" />
      <Input placeholder="Education" {...register('education')} aria-label="Education" />
      <Input placeholder="Experience" {...register('experience')} aria-label="Experience" />
      <Button>Save profile</Button>
    </form>
  );
}
