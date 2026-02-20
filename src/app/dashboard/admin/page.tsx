import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AdminPage() {
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold">Admin CMS</h1>
      <Input placeholder="Blog title" aria-label="Blog title" />
      <Input placeholder="SEO description" aria-label="SEO description" />
      <Button>Publish Post</Button>
    </section>
  );
}
