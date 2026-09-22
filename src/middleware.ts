import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'careerpulse-secret-key-super-secure-token-2026'
);

const COOKIE_NAME = 'careerpulse_session';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /user and /admin routes
  const isUserRoute = pathname.startsWith('/user');
  const isAdminRoute = pathname.startsWith('/admin');

  if (!isUserRoute && !isAdminRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    const userRole = (payload as { role?: string }).role;

    if (isAdminRoute && userRole !== 'ADMIN' && userRole !== 'PUBLISHER') {
      return NextResponse.redirect(new URL('/user', request.url));
    }

    return NextResponse.next();
  } catch {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: ['/user/:path*', '/admin/:path*'],
};
