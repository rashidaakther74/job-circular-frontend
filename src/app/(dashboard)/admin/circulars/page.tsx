import Link from 'next/link';
import { 
  FileText, 
  PlusCircle, 
  Trash2, 
  ExternalLink, 
  Edit3, 
  ShieldCheck, 
  Building2 
} from '@/components/common/Icons';
import { getAllCirculars } from '@/lib/data-store';
import { formatDate, getDaysRemaining } from '@/lib/utils';
import { deleteCircularAction } from '@/actions/circularActions';

export default async function AdminCircularsListPage() {
  const circulars = await getAllCirculars();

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
            Add, update, or remove job notices from the public notice board.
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
                <th style={{ padding: '0.75rem 1rem' }}>Vacancies</th>
                <th style={{ padding: '0.75rem 1rem' }}>Deadline</th>
                <th style={{ padding: '0.75rem 1rem' }}>Sector</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {circulars.map((circ) => {
                const deadlineInfo = getDaysRemaining(circ.applicationDeadline);
                return (
                  <tr key={circ.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--text-primary)', maxWidth: '320px' }}>
                      <Link href={`/circulars/${circ.slug}`} style={{ color: 'inherit' }} target="_blank">
                        {circ.title}
                      </Link>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
                      {circ.organization.name}
                    </td>
                    <td style={{ padding: '1rem', fontWeight: 700, color: '#10B981' }}>
                      {circ.vacancies.toLocaleString()}
                    </td>
                    <td style={{ padding: '1rem', color: deadlineInfo.isExpired ? '#F43F5E' : 'var(--text-secondary)' }}>
                      {formatDate(circ.applicationDeadline)}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className="badge badge-neutral" style={{ fontSize: '0.75rem' }}>
                        {circ.organization.type}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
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
