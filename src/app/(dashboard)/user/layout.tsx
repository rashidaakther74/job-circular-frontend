import { getCurrentUser, getAccessToken } from '@/lib/auth';
import UserHeader from '@/components/user/UserHeader';
import UserSidebar from '@/components/user/UserSidebar';
import PushNotificationSubscriber from '@/components/common/PushNotificationSubscriber';

export default async function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentUser, token] = await Promise.all([
    getCurrentUser(),
    getAccessToken(),
  ]);

  const user = currentUser || {
    id: 'user-demo',
    name: 'Rahim Ahmed',
    email: 'seeker@careerpulse.com',
    role: 'USER',
    accessToken: '',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-subtle, #F8FAFC)',
      }}
    >
      <UserHeader currentUser={user} />

      {/* Grid Container */}
      <div
        className="container-wide dashboard-layout"
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '270px minmax(0, 1fr)',
          gap: '2rem',
          padding: '2rem 1.5rem 4rem 1.5rem',
          alignItems: 'start',
          boxSizing: 'border-box',
          width: '100%',
        }}
      >
        <UserSidebar />

        <main style={{ minWidth: 0, width: '100%' }}>
          {children}
        </main>
      </div>

      {/* Web Push Notification Subscriber */}
      {token && <PushNotificationSubscriber token={token} />}
    </div>
  );
}