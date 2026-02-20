import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-md space-y-3 p-6">
      <h1 className="text-2xl font-bold">Register</h1>
      <Input placeholder="Name" aria-label="Name" />
      <Input placeholder="Email" aria-label="Email" />
      <Input type="password" placeholder="Password" aria-label="Password" />
      <Button>Create account</Button>
    </main>
  );
}
