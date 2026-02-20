import { NextResponse } from 'next/server';
import { signUserToken } from '@/lib/auth/session';

export async function POST(req: Request) {
  const body = await req.json();
  const role = body.role ?? 'candidate';
  const user = { id: 'u1', name: 'Demo User', email: body.email, role };
  const token = signUserToken(user);
  const res = NextResponse.json({ user });
  res.cookies.set('access_token', token, { httpOnly: true, sameSite: 'lax', path: '/' });
  res.cookies.set('role', role, { httpOnly: true, sameSite: 'lax', path: '/' });
  return res;
}
