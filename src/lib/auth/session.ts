import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { Role, User } from '@/lib/types';

const secret = process.env.JWT_SECRET ?? 'dev-secret';

export function signUserToken(user: User) {
  return jwt.sign(user, secret, { expiresIn: '8h' });
}

export function getServerUser(): User | null {
  const token = cookies().get('access_token')?.value;
  if (!token) return null;
  try {
    return jwt.verify(token, secret) as User;
  } catch {
    return null;
  }
}

export function hasRole(role: Role, allowed: Role[]) {
  return allowed.includes(role);
}
