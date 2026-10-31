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
    <>
      <style>{`
        .user-dashboard-grid {
          display: grid;
          grid-template-columns: 270px minmax(0, 1fr);
          gap: 2rem;
          padding: 2rem 1.5rem 4rem 1.5rem;
          align-items: start;
          box-sizing: border-box;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
        }

        /* ডেস্কটপে সাইডবার স্টিকি রাখার জন্য */
        .user-sticky-sidebar {
          position: sticky;
          top: 2rem;
          width: 100%;
          min-width: 0;
          z-index: 20;
        }

        /* মোবাইলে স্টিকি বন্ধ হয়ে নরমাল ফ্লো বজায় রাখবে */
        @media (max-width: 900px) {
          .user-dashboard-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
            padding: 1.25rem 1rem 3rem 1rem !important;
          }
          .user-sticky-sidebar {
            position: static !important;
            top: auto !important;
          }
        }
      `}</style>

      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#F8FAFC',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
        }}
      >
        <UserHeader currentUser={user} />

        {/* স্টিকি গ্রিড কন্টেইনার */}
        <div className="user-dashboard-grid">
          <aside className="user-sticky-sidebar">
            <UserSidebar />
          </aside>

          <main style={{ minWidth: 0, width: '100%' }}>
            {children}
          </main>
        </div>

        {/* Web Push Notification Subscriber */}
        {token && <PushNotificationSubscriber token={token} />}
      </div>
    </>
  );
}