import Link from 'next/link';
import { 
  FileText, 
  Users, 
  Eye, 
  Download, 
  PlusCircle, 
  Building2, 
  Layers, 
  ArrowRight, 
  ExternalLink,
  ShieldCheck,
  Flame
} from '@/components/common/Icons';
import { getAllCirculars, INITIAL_CATEGORIES, INITIAL_ORGANIZATIONS } from '@/lib/data-store';
import { formatDate, getDaysRemaining, getOrgTypeBadge } from '@/lib/utils';

export default async function AdminDashboardPage() {
  const circulars = await getAllCirculars();
  const totalVacancies = circulars.reduce((sum, c) => sum + c.vacancies, 0);
  const totalViews = circulars.reduce((sum, c) => sum + c.viewsCount, 0);
  const totalDownloads = circulars.reduce((sum, c) => sum + c.downloadsCount, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Welcome Banner */}
      <div className="glass-card" style={{
        padding: '2rem',
        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(16, 185, 129, 0.08) 100%)',
        border: '1px solid rgba(245, 158, 11, 0.3)',
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: '#F59E0B',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: '0.4rem',
            }}>
              <ShieldCheck size={14} /> Publisher & Admin Command Center
            </div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
              Job Circular Publishing Operations
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Monitor circular views, verify official notices, and manage recruitment postings.
            </p>
          </div>

          <Link href="/admin/circulars/new" className="btn btn-primary btn-lg" style={{ gap: '0.5rem' }}>
            <PlusCircle size={18} /> Post New Circular
          </Link>
        </div>
      </div>

      {/* Analytics KPI Metrics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.25rem',
      }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Active Circulars</span>
            <FileText size={18} color="#10B981" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#10B981' }}>
            {circulars.length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Published notices live
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Vacancies</span>
            <Users size={18} color="#38BDF8" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#38BDF8' }}>
            {totalVacancies.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Across all active circulars
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Circular Views</span>
            <Eye size={18} color="#818CF8" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#818CF8' }}>
            {totalViews.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Candidate readership
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>PDF Downloads</span>
            <Download size={18} color="#F59E0B" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#F59E0B' }}>
            {totalDownloads.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Official notices fetched
          </div>
        </div>
      </div>

      {/* Published Circulars Management Table Preview */}
      <div className="glass-card" style={{ padding: '1.75rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.25rem',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '1rem',
        }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              Live Published Circulars
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.825rem' }}>
              Manage, edit, or delete circular notices published on the public portal.
            </p>
          </div>

          <Link href="/admin/circulars" className="btn btn-outline btn-sm">
            View All Circulars <ArrowRight size={14} />
          </Link>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Position / Title</th>
                <th style={{ padding: '0.75rem 1rem' }}>Organization</th>
                <th style={{ padding: '0.75rem 1rem' }}>Category</th>
                <th style={{ padding: '0.75rem 1rem' }}>Vacancies</th>
                <th style={{ padding: '0.75rem 1rem' }}>Deadline</th>
                <th style={{ padding: '0.75rem 1rem' }}>Views</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {circulars.map((circ) => {
                const deadlineInfo = getDaysRemaining(circ.applicationDeadline);
                return (
                  <tr key={circ.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--text-primary)', maxWidth: '280px' }}>
                      <Link href={`/circulars/${circ.slug}`} style={{ color: 'inherit' }} target="_blank">
                        {circ.title}
                      </Link>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
                      {circ.organization.name}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className="badge badge-neutral" style={{ fontSize: '0.75rem' }}>
                        {circ.category.name}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', fontWeight: 700, color: '#10B981' }}>
                      {circ.vacancies.toLocaleString()}
                    </td>
                    <td style={{ padding: '1rem', color: deadlineInfo.isExpired ? '#F43F5E' : 'var(--text-secondary)' }}>
                      {formatDate(circ.applicationDeadline)}
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>
                      {circ.viewsCount.toLocaleString()}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <Link href={`/circulars/${circ.slug}`} className="btn btn-ghost btn-sm" target="_blank">
                        <ExternalLink size={14} /> View
                      </Link>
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
