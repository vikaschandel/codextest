import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json([
    { id: 'job-101', title: 'Frontend Engineer', location: 'Remote' },
    { id: 'job-102', title: 'TypeScript Developer', location: 'Berlin' }
  ]);
}
