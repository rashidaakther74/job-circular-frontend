import { getCurrentUser } from '@/lib/auth';
import UserHeader from '@/components/user/UserHeader';
import UserSidebar from '@/components/user/UserSidebar';

export default async function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentUser = await getCurrentUser() || {
    id: 'user-demo',
    name: 'Rahim Ahmed',
    email: 'seeker@careerpulse.com',
    role: 'USER',
    accessToken: '',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-subtle)' }}>
      <UserHeader currentUser={currentUser} />

      {/* Body Grid with Sidebar */}
      <div className="container-wide dashboard-layout" style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '260px 1fr',
        gap: '2rem',
        padding: '2rem 1.5rem 4rem 1.5rem',
      }}>
        <UserSidebar />

        {/* Dashboard Main View Area */}
        <main style={{ minWidth: 0 }}>
          {children}
        </main>
      </div>
    </div>
  );
}