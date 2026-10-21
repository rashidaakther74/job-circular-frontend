import { getCurrentUser } from '@/lib/auth';
import UserHeader from './UserHeader';
import { Suspense } from 'react';

async function UserHeaderContent() {
  const currentUser = await getCurrentUser() || {
    id: 'user-demo',
    name: 'Rahim Ahmed',
    email: 'seeker@careerpulse.com',
    role: 'USER',
    accessToken: '',
  };

  return <UserHeader currentUser={currentUser} />;
}

export default function UserHeaderAsync() {
  return (
    <Suspense fallback={<div style={{ height: '4.5rem' }} />}>
      <UserHeaderContent />
    </Suspense>
  );
}