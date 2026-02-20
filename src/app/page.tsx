import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <section className="rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold">Job Marketplace, Training & Expert Support</h1>
        <p className="mt-2 text-slate-600">Find jobs, build profiles, enroll in courses, and open tickets with experts.</p>
        <div className="mt-4 flex gap-3">
          <Link href="/jobs"><Button>Browse Jobs</Button></Link>
          <Link href="/training"><Button className="bg-slate-700">Explore Training</Button></Link>
        </div>
      </section>
    </main>
  );
}
