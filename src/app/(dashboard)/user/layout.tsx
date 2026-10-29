import { getCurrentUser } from '@/lib/auth';
import UserHeader from '@/components/user/UserHeader';
import UserSidebar from '@/components/user/UserSidebar';

export default async function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentUser = (await getCurrentUser()) || {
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
      <UserHeader currentUser={currentUser} />

      {/* Grid Container */}
      <div
        className="container-wide dashboard-layout"
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '270px minmax(0, 1fr)',
          gap: '2rem',
          padding: '2rem 1.5rem 4rem 1.5rem',
          alignItems: 'start', // এটি নিশ্চিত করে সাইডবার পুরো গ্রিডের সমান লম্বা হবে না
          boxSizing: 'border-box',
          width: '100%',
        }}
      >
        <UserSidebar />

        <main style={{ minWidth: 0, width: '100%' }}>
          {children}
        </main>
      </div>
    </div>
  );
}