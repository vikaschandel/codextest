import Link from 'next/link';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Blog | JobTrain Hub', description: 'Career and training insights.' };
const posts = [{ slug: 'frontend-hiring-trends', title: 'Frontend Hiring Trends 2026' }];
export default function BlogPage() {
  return <main className="mx-auto max-w-5xl p-6">{posts.map((post) => <Link key={post.slug} href={`/blog/${post.slug}`} className="block rounded bg-white p-4">{post.title}</Link>)}</main>;
}
