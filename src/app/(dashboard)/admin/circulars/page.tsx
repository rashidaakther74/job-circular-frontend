import Link from 'next/link';
import { 
  FileText, 
  PlusCircle, 
  Trash2, 
  ExternalLink, 
  Edit3, 
  ShieldCheck, 
  Building2,
  CheckCircle2,
  Clock
} from '@/components/common/Icons';
import { getAccessToken, getCurrentUser } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';
import { formatDate, getDaysRemaining } from '@/lib/utils';
import { 
  deleteCircularAction, 
  publishCircularAction, 
  unpublishCircularAction, 
  closeCircularAction 
} from '@/actions/circularActions';
import { redirect } from 'next/navigation';

export const revalidate = 0;

export default async function AdminCircularsListPage() {
  const token = await getAccessToken();
  const user = await getCurrentUser();

  if (!token || !user) {
    redirect('/login?redirect=/admin/circulars');
  }

  const jobsRes = await apiClient.getAdminJobs({ limit: 100 }, token).catch(() => ({ data: [] }));
  const circulars = jobsRes.data || [];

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
            Manage Published Circulars
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Add, update, publish, or remove job notices on the backend API.
          </p>
        </div>

        <Link href="/admin/circulars/new" className="btn btn-primary">
          <PlusCircle size={16} /> Post New Circular
        </Link>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Title</th>
                <th style={{ padding: '0.75rem 1rem' }}>Recruiting Body</th>
                <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                <th style={{ padding: '0.75rem 1rem' }}>Vacancies</th>
                <th style={{ padding: '0.75rem 1rem' }}>Deadline</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {circulars.map((circ) => {
                const deadlineInfo = getDaysRemaining(circ.deadline);
                return (
                  <tr key={circ.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--text-primary)', maxWidth: '280px' }}>
                      <Link href={`/circulars/${circ.slug}`} style={{ color: 'inherit' }} target="_blank">
                        {circ.title}
                      </Link>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
                      {circ.organization?.name}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`badge ${circ.status === 'PUBLISHED' ? 'badge-govt' : circ.status === 'DRAFT' ? 'badge-neutral' : 'badge-urgent'}`} style={{ fontSize: '0.75rem' }}>
                        {circ.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', fontWeight: 700, color: '#10B981' }}>
                      {circ.vacancy ? circ.vacancy.toLocaleString() : '1+'}
                    </td>
                    <td style={{ padding: '1rem', color: deadlineInfo.isExpired ? '#F43F5E' : 'var(--text-secondary)' }}>
                      {formatDate(circ.deadline)}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                        {circ.status === 'DRAFT' ? (
                          <form action={async () => {
                            'use server';
                            await publishCircularAction(circ.id);
                          }}>
                            <button
                              type="submit"
                              className="btn btn-ghost btn-sm"
                              title="Publish Circular"
                              style={{ color: '#10B981' }}
                            >
                              <CheckCircle2 size={15} />
                            </button>
                          </form>
                        ) : circ.status === 'PUBLISHED' ? (
                          <form action={async () => {
                            'use server';
                            await unpublishCircularAction(circ.id);
                          }}>
                            <button
                              type="submit"
                              className="btn btn-ghost btn-sm"
                              title="Unpublish (Move to Draft)"
                              style={{ color: '#F59E0B' }}
                            >
                              <Clock size={15} />
                            </button>
                          </form>
                        ) : null}

                        <Link
                          href={`/circulars/${circ.slug}`}
                          className="btn btn-ghost btn-sm"
                          target="_blank"
                          title="View on Public Portal"
                        >
                          <ExternalLink size={15} />
                        </Link>

                        <form action={async () => {
                          'use server';
                          await deleteCircularAction(circ.id);
                        }}>
                          <button
                            type="submit"
                            className="btn btn-danger btn-sm"
                            title="Delete Circular"
                            style={{ padding: '0.35rem 0.5rem' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
