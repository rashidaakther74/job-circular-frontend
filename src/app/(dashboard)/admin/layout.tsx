import { getCurrentUser } from '@/lib/auth';
import AdminHeader from '@/components/admin/AdminHeader';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentUser = await getCurrentUser() || {
    id: 'admin-demo-1',
    name: 'System Administrator',
    email: 'admin@jobcircular.gov.bd',
    role: 'ADMIN',
    accessToken: '',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-main)' }}>
      <AdminHeader currentUser={currentUser} />

      {/* Main Admin Grid */}
      <div className="container-wide admin-layout" style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '260px 1fr',
        gap: '2rem',
        padding: '2rem 1.5rem 4rem 1.5rem',
      }}>
        <AdminSidebar />

        {/* Content View */}
        <main style={{ minWidth: 0 }}>
          {children}
        </main>
      </div>
    </div>
  );
}
