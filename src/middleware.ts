import { NextRequest, NextResponse } from 'next/server';

const roleRules: Record<string, string[]> = {
  '/dashboard/admin': ['admin'],
  '/dashboard/candidate': ['candidate'],
  '/dashboard/employer': ['employer'],
  '/dashboard/expert': ['expert']
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith('/dashboard')) return NextResponse.next();

  const token = request.cookies.get('access_token')?.value;
  const role = request.cookies.get('role')?.value;

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const matched = Object.entries(roleRules).find(([prefix]) => pathname.startsWith(prefix));
  if (matched && role && !matched[1].includes(role)) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*']
};
