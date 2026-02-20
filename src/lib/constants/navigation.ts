import { NavItem } from '@/lib/types';

export const publicNav: NavItem[] = [
  { label: 'Jobs', href: '/jobs' },
  { label: 'Training', href: '/training' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];

export const dashboardNav: NavItem[] = [
  { label: 'Overview', href: '/dashboard' },
  { label: 'Profile', href: '/dashboard/profile', roles: ['candidate', 'employer'] },
  { label: 'Jobs', href: '/dashboard/jobs', roles: ['candidate', 'employer'] },
  { label: 'Training', href: '/dashboard/training', roles: ['candidate'] },
  { label: 'Tickets', href: '/dashboard/tickets', roles: ['candidate', 'expert', 'admin'] },
  { label: 'Payments', href: '/dashboard/payments', roles: ['candidate', 'admin'] },
  { label: 'Admin', href: '/dashboard/admin', roles: ['admin'] },
  { label: 'Employer', href: '/dashboard/employer', roles: ['employer'] },
  { label: 'Expert', href: '/dashboard/expert', roles: ['expert'] },
  { label: 'Candidate', href: '/dashboard/candidate', roles: ['candidate'] }
];
