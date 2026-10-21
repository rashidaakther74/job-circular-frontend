'use server';

import { setSessionCookie, clearSessionCookie, getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';

export async function loginAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const redirectTo = (formData.get('redirectTo') as string) || '/';

  if (!email || !password) {
    return { success: false, error: 'Email and password are required.' };
  }

  try {
    const response = await apiClient.login(email.trim(), password);

    if (response.success && response.data?.accessToken) {
      await setSessionCookie(response.data.accessToken);
      const role = response.data.user.role;
      const target = redirectTo !== '/' ? redirectTo : role === 'ADMIN' ? '/admin' : '/user';
      return { success: true, redirectTo: target };
    }

    return { success: false, error: response.message || 'Login failed' };
  } catch (error: any) {
    return { success: false, error: error.message || 'Invalid email or password.' };
  }
}

export async function setSessionAction(token: string) {
  await setSessionCookie(token);
  return { success: true };
}

export async function quickDemoLoginAction(role: 'ADMIN' | 'PUBLISHER' | 'USER') {
  try {
    let email = '';
    let password = '';
    let name = '';

    if (role === 'ADMIN') {
      email = 'admin@jobcircular.gov.bd';
      password = 'AdminPassword123!';
    } else if (role === 'PUBLISHER') {
      email = 'publisher@jobcircular.gov.bd';
      password = 'PublisherPassword123!';
      name = 'Circular Notice Publisher';
    } else {
      email = 'candidate@jobcircular.gov.bd';
      password = 'CandidatePassword123!';
      name = 'Rahim Ahmed (Candidate)';
    }

    try {
      const loginRes = await apiClient.login(email, password);
      if (loginRes.success && loginRes.data?.accessToken) {
        await setSessionCookie(loginRes.data.accessToken);
        const targetPath = role === 'ADMIN' ? '/admin' : '/user';
        return { success: true, redirectTo: targetPath };
      }
    } catch {
      if (role !== 'ADMIN') {
        try {
          const regRes = await apiClient.register(name, email, password);
          if (regRes.success && regRes.data?.accessToken) {
            await setSessionCookie(regRes.data.accessToken);
            const targetPath = role === 'PUBLISHER' ? '/admin' : '/user';
            return { success: true, redirectTo: targetPath };
          }
        } catch {
        }
      }
    }

    const fallbackRes = await apiClient.login('admin@jobcircular.gov.bd', 'AdminPassword123!');
    if (fallbackRes.success && fallbackRes.data?.accessToken) {
      await setSessionCookie(fallbackRes.data.accessToken);
      return { success: true, redirectTo: role === 'ADMIN' ? '/admin' : '/user' };
    }

    return { success: false, error: 'Could not perform demo login.' };
  } catch (error: any) {
    return { success: false, error: error.message || 'Demo login failed.' };
  }
}

export async function registerAction(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!name || !email || !password) {
    return { success: false, error: 'Name, email and password are required.' };
  }

  try {
    const response = await apiClient.register(name.trim(), email.trim(), password);

    if (response.success && response.data?.accessToken) {
      await setSessionCookie(response.data.accessToken);
      const role = response.data.user.role;
      return { success: true, redirectTo: role === 'ADMIN' ? '/admin' : '/user' };
    }

    return { success: false, error: response.message || 'Registration failed' };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to create account.' };
  }
}

export async function logoutAction() {
  try {
    const token = await getAccessToken();
    if (token) {
      try {
        await apiClient.logout(token);
      } catch {
      }
    }
  } catch {
  } finally {
    await clearSessionCookie();
  }
}

export async function updatePasswordAction(oldPassword: string, newPassword: string) {
  try {
    const token = await getAccessToken();
    if (!token) {
      return { success: false, error: 'Authentication session expired. Please sign in again.' };
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1'}/users/me/password`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ oldPassword, newPassword }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === false) {
      return { success: false, error: data.message || 'Failed to update password.' };
    }

    return { success: true, message: data.message || 'Password updated successfully!' };
  } catch (error: any) {
    return { success: false, error: error?.message || 'Server connection error.' };
  }
}