import type { Metadata } from 'next';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return { title: `${params.slug} | Blog` };
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  return <main className="mx-auto max-w-4xl p-6">Blog detail: {params.slug}</main>;
}
