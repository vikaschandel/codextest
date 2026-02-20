import Link from 'next/link';

const courses = [{ id: 'react-pro', title: 'React Pro Course' }, { id: 'interview-bootcamp', title: 'Interview Bootcamp' }];

export default function TrainingListingPage() {
  return <main className="mx-auto max-w-5xl space-y-3 p-6">{courses.map((course) => <Link key={course.id} href={`/training/${course.id}`} className="block rounded-xl bg-white p-4">{course.title}</Link>)}</main>;
}
