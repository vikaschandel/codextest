export type Role = 'admin' | 'candidate' | 'employer' | 'expert';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface NavItem {
  label: string;
  href: string;
  roles?: Role[];
}
