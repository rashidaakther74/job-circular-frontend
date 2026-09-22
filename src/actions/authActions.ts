'use server';

import { redirect } from 'next/navigation';
import { setSessionCookie, clearSessionCookie, hashPassword, verifyPassword, UserSession } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function loginAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const redirectTo = (formData.get('redirectTo') as string) || '/';

  if (!email || !password) {
    return { success: false, error: 'Email and password are required.' };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (user) {
      const isValid = await verifyPassword(password, user.passwordHash);
      if (isValid) {
        await setSessionCookie({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role as any,
        });
        return { success: true, redirectTo };
      }
    }
  } catch {
    // Demo fallback logic
  }

  // Demo fallback credentials
  if (email === 'admin@careerpulse.com' && password === 'admin123') {
    await setSessionCookie({
      id: 'admin-demo-1',
      name: 'System Administrator',
      email: 'admin@careerpulse.com',
      role: 'ADMIN',
    });
    return { success: true, redirectTo: '/admin' };
  } else if (email === 'publisher@careerpulse.com' && password === 'publisher123') {
    await setSessionCookie({
      id: 'pub-demo-1',
      name: 'BPSC Notice Publisher',
      email: 'publisher@careerpulse.com',
      role: 'PUBLISHER',
    });
    return { success: true, redirectTo: '/admin' };
  } else if (email === 'seeker@careerpulse.com' && password === 'seeker123') {
    await setSessionCookie({
      id: 'user-demo',
      name: 'Rahim Ahmed',
      email: 'seeker@careerpulse.com',
      role: 'USER',
    });
    return { success: true, redirectTo: '/user' };
  }

  return { success: false, error: 'Invalid credentials. Use one of the Demo accounts or valid registered email.' };
}

export async function quickDemoLoginAction(role: 'ADMIN' | 'PUBLISHER' | 'USER') {
  let session: UserSession;

  if (role === 'ADMIN') {
    session = {
      id: 'admin-demo-1',
      name: 'System Administrator',
      email: 'admin@careerpulse.com',
      role: 'ADMIN',
    };
  } else if (role === 'PUBLISHER') {
    session = {
      id: 'pub-demo-1',
      name: 'Notice Publisher',
      email: 'publisher@careerpulse.com',
      role: 'PUBLISHER',
    };
  } else {
    session = {
      id: 'user-demo',
      name: 'Rahim Ahmed (Candidate)',
      email: 'seeker@careerpulse.com',
      role: 'USER',
    };
  }

  await setSessionCookie(session);
  const targetPath = role === 'ADMIN' || role === 'PUBLISHER' ? '/admin' : '/user';
  return { success: true, redirectTo: targetPath };
}

export async function registerAction(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const role = (formData.get('role') as string) || 'USER';

  if (!name || !email || !password) {
    return { success: false, error: 'Name, email and password are required.' };
  }

  try {
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role,
      },
    });

    await setSessionCookie({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role as any,
    });

    return { success: true, redirectTo: role === 'ADMIN' ? '/admin' : '/user' };
  } catch (error: any) {
    // If DB fails, create mock session
    await setSessionCookie({
      id: `user-${Date.now()}`,
      name,
      email,
      role: role as any,
    });
    return { success: true, redirectTo: role === 'ADMIN' ? '/admin' : '/user' };
  }
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect('/');
}
