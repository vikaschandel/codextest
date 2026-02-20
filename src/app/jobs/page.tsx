'use client';

import Link from 'next/link';
import { useJobs } from '@/hooks/use-jobs';

export default function JobsPage() {
  const { data, isLoading, isError } = useJobs();
  if (isLoading) return <main className="p-6">Loading jobs...</main>;
  if (isError) return <main className="p-6">Error loading jobs.</main>;
  if (!data?.length) return <main className="p-6">No jobs available.</main>;

  return (
    <main className="mx-auto max-w-6xl space-y-3 p-6">
      {data.map((job) => <Link className="block rounded-xl bg-white p-4" href={`/jobs/${job.id}`} key={job.id}>{job.title} · {job.location}</Link>)}
    </main>
  );
}
