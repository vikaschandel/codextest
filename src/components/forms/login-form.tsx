'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema) });
  const onSubmit = async (values: FormValues) => {
    await fetch('/api/mock/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: values.email, role: 'candidate' })
    });
    window.location.href = '/dashboard';
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label className="mb-1 block text-sm">Email</label>
        <Input {...register('email')} aria-invalid={!!errors.email} />
      </div>
      <div>
        <label className="mb-1 block text-sm">Password</label>
        <Input type="password" {...register('password')} aria-invalid={!!errors.password} />
      </div>
      {(errors.email || errors.password) && <p className="text-sm text-red-600">Please enter valid credentials.</p>}
      <Button disabled={isSubmitting}>{isSubmitting ? 'Signing in...' : 'Sign in'}</Button>
    </form>
  );
}
