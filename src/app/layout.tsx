import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/layout/site-header';
import { QueryProvider } from '@/components/providers/query-provider';

export const metadata: Metadata = {
  title: 'JobTrain Hub',
  description: 'Role-based job marketplace, training and expert support platform.',
  openGraph: {
    title: 'JobTrain Hub',
    description: 'Discover jobs, enroll in training, and get expert help.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <SiteHeader />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
