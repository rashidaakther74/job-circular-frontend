import { Layers, Briefcase, PlusCircle } from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import { getAccessToken, getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export const revalidate = 0;

export default async function AdminCategoriesPage() {
  const token = await getAccessToken();
  const user = await getCurrentUser();

  if (!token || !user) {
    redirect('/login?redirect=/admin/categories');
  }

  const res = await apiClient.getCategories().catch(() => ({ data: [] }));
  const categories = res.data || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '1.5rem',
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.35rem' }}>
            Job Categories & Taxonomies
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Manage category taxonomies and circular associations on the backend API.
          </p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '0.75rem 1rem' }}>Category Name</th>
              <th style={{ padding: '0.75rem 1rem' }}>Slug</th>
              <th style={{ padding: '0.75rem 1rem' }}>Description</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Active Circulars</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Briefcase size={16} color="#10B981" />
                    {cat.name}
                  </div>
                </td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  {cat.slug}
                </td>
                <td style={{ padding: '1rem', color: 'var(--text-secondary)', maxWidth: '300px' }}>
                  {cat.description || 'No description provided'}
                </td>
                <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 700, color: '#10B981' }}>
                  {cat._count?.jobs ?? 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
