import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { decodeJwt } from 'jose';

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
    const payload = decodeJwt(token) as { role?: string; exp?: number };

    // Check expiration if present
    if (payload.exp && Date.now() >= payload.exp * 1000) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      const res = NextResponse.redirect(loginUrl);
      res.cookies.delete(COOKIE_NAME);
      return res;
    }

    const userRole = payload.role;

    if (isAdminRoute && userRole !== 'ADMIN' && userRole !== 'EDITOR' && userRole !== 'PUBLISHER') {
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
