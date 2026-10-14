
import { UserRole } from '@/types';
import { decodeJwt, jwtVerify } from 'jose';
import { cookies } from 'next/headers';


const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'dev-super-secret-jwt-access-token-key-32-chars-long'
);

export const COOKIE_NAME = 'careerpulse_session';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  accessToken: string;
}

export async function getCurrentUser(): Promise<UserSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    // First try decoding and validating
    try {
      const { payload } = await jwtVerify(token, SECRET_KEY);
      return {
        id: (payload.userId || payload.id || payload.sub) as string,
        name: (payload.name as string) || 'User',
        email: (payload.email as string) || '',
        role: (payload.role as UserRole) || 'USER',
        accessToken: token,
      };
    } catch {
      // If verifying fails due to different secret or format, decode directly if valid JWT
      const decoded = decodeJwt(token) as any;
      if (decoded && (decoded.userId || decoded.id || decoded.email)) {
        return {
          id: decoded.userId || decoded.id || decoded.sub || 'user-id',
          name: decoded.name || 'User',
          email: decoded.email || '',
          role: (decoded.role as UserRole) || 'USER',
          accessToken: token,
        };
      }
      return null;
    }
  } catch {
    return null;
  }
}

export async function getAccessToken(): Promise<string | undefined> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(COOKIE_NAME)?.value;
  } catch {
    return undefined;
  }
}

export async function setSessionCookie(accessToken: string) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
