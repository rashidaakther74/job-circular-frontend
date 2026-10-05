import { getCurrentUser, getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';
import { redirect } from 'next/navigation';
import ProfileForm from '@/components/user/ProfileForm';

export const revalidate = 0;

export default async function UserProfilePage() {
  const token = await getAccessToken();
  const sessionUser = await getCurrentUser();

  if (!token || !sessionUser) {
    redirect('/login?redirect=/user/profile');
  }

  const profileRes = await apiClient.getProfile(token).catch(() => ({ data: sessionUser }));
  const user = profileRes.data || sessionUser;

  return <ProfileForm initialUser={user} />;
}