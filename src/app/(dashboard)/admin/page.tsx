import Link from 'next/link';
import {
  FileText,
  Users,
  PlusCircle,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Bookmark
} from '@/components/common/Icons';
import { getAccessToken, getCurrentUser } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';
import { formatDate, getDaysRemaining } from '@/lib/utils';
import { redirect } from 'next/navigation';

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const token = await getAccessToken();
  const user = await getCurrentUser();

  if (!token || !user) {
    redirect('/login?redirect=/admin');
  }

  const [overviewRes, jobsRes] = await Promise.all([
    apiClient.getAdminOverview(token).catch(() => ({ data: undefined })),
    apiClient.getAdminJobs({ limit: 10 }, token).catch(() => ({ data: [] })),
  ]);

  const overview = overviewRes?.data || {
    totalJobs: 0,
    publishedJobs: 0,
    draftJobs: 0,
    closedJobs: 0,
    totalVacancies: 0,
    totalUsers: 0,
    totalApplications: 0,
    totalSavedJobs: 0,
    totalOrganizations: 0,
    totalCategories: 0,
  };

  const circulars = Array.isArray(jobsRes?.data) ? jobsRes.data : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
      {/* Welcome Banner */}
      <div
        style={{
          padding: '2rem',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.04)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: '#2563EB',
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                marginBottom: '0.5rem',
                background: 'var(--secondary-light)',
                padding: '0.25rem 0.65rem',
                borderRadius: '4px',
              }}
            >
              <ShieldCheck size={14} /> Publisher & Admin Command Center
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.4rem 0', letterSpacing: '-0.02em' }}>
              Job Circular Publishing Operations
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: 0 }}>
              Logged in as <strong style={{ color: 'var(--text-primary)' }}>{user?.name || 'Administrator'}</strong> ({user?.role || 'ADMIN'}) — Connected to live CareerPulse database.
            </p>
          </div>

          <Link
            href="/admin/circulars/new"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.4rem',
              fontSize: '0.88rem',
              fontWeight: 600,
              color: '#FFFFFF',
              background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
              border: 'none',
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.28)',
              transition: 'all 0.2s ease',
            }}
          >
            <PlusCircle size={18} /> Post New Circular
          </Link>
        </div>
      </div>

      {/* Analytics KPI Metrics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {/* Metric 1 */}
        <div
          style={{
            padding: '1.5rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Active Published</span>
            <div style={{ padding: '0.4rem', background: '#ECFDF5', borderRadius: '6px', display: 'flex' }}>
              <FileText size={18} color="#059669" />
            </div>
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {(overview?.publishedJobs ?? 0).toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
            <span style={{ fontWeight: 600, color: '#F59E0B' }}>{overview?.draftJobs ?? 0}</span> drafts / <span style={{ fontWeight: 600, color: '#DC2626' }}>{overview?.closedJobs ?? 0}</span> closed
          </div>
        </div>

        {/* Metric 2 */}
        <div
          style={{
            padding: '1.5rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Vacancies</span>
            <div style={{ padding: '0.4rem', background: 'var(--secondary-light)', borderRadius: '6px', display: 'flex' }}>
              <Users size={18} color="#2563EB" />
            </div>
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#2563EB' }}>
            {(overview?.totalVacancies ?? 0).toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
            Across all active positions
          </div>
        </div>

        {/* Metric 3 */}
        <div
          style={{
            padding: '1.5rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Tracked Applications</span>
            <div style={{ padding: '0.4rem', background: '#F5F3FF', borderRadius: '6px', display: 'flex' }}>
              <CheckCircle2 size={18} color="#7C3AED" />
            </div>
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {(overview?.totalApplications ?? 0).toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
            Candidate diary entries
          </div>
        </div>

        {/* Metric 4 */}
        <div
          style={{
            padding: '1.5rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Saved Bookmarks</span>
            <div style={{ padding: '0.4rem', background: '#FFFBEB', borderRadius: '6px', display: 'flex' }}>
              <Bookmark size={18} color="#D97706" />
            </div>
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {(overview?.totalSavedJobs ?? 0).toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
            Candidate saved circulars
          </div>
        </div>
      </div>

      {/* Published Circulars Table */}
      <div
        style={{
          padding: '1.75rem',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.04)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.25rem',
            borderBottom: '1px solid var(--border-subtle)',
            paddingBottom: '1rem',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.25rem 0' }}>
              Live Published Circulars
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', margin: 0 }}>
              Manage, monitor, and inspect circular notices published on the CareerPulse platform.
            </p>
          </div>

          <Link
            href="/admin/circulars"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: '#2563EB',
              textDecoration: 'none',
              padding: '0.45rem 0.85rem',
              border: '1px solid #DBEAFE',
              backgroundColor: 'var(--secondary-light)',
              transition: 'background-color 0.15s ease',
            }}
          >
            View All Circulars <ArrowRight size={14} />
          </Link>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-subtle)' }}>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Position / Title</th>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Organization</th>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Status</th>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Vacancies</th>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Deadline</th>
                <th style={{ padding: '0.85rem 1rem', textAlign: 'right', fontWeight: 600 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {circulars.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '2.5rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No circulars found. Create your first circular using the button above.
                  </td>
                </tr>
              ) : (
                circulars.map((circ: any) => {
                  const deadlineInfo = getDaysRemaining(circ?.deadline);
                  const isPublished = circ?.status === 'PUBLISHED';
                  const isDraft = circ?.status === 'DRAFT';

                  return (
                    <tr
                      key={circ.id}
                      style={{
                        borderBottom: '1px solid var(--border-subtle)',
                        transition: 'background-color 0.15s ease',
                      }}
                    >
                      <td style={{ padding: '0.9rem 1rem', fontWeight: 600, color: 'var(--text-primary)', maxWidth: '260px' }}>
                        <Link
                          href={`/circulars/${circ.slug}`}
                          style={{ color: 'var(--text-primary)', textDecoration: 'none' }}
                          target="_blank"
                        >
                          {circ.title}
                        </Link>
                      </td>
                      <td style={{ padding: '0.9rem 1rem', color: 'var(--text-secondary)' }}>
                        {circ.organization?.name || 'N/A'}
                      </td>
                      <td style={{ padding: '0.9rem 1rem' }}>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '0.2rem 0.55rem',
                            borderRadius: '3px',
                            backgroundColor: isPublished ? '#ECFDF5' : isDraft ? '#F1F5F9' : '#FEF2F2',
                            color: isPublished ? '#059669' : isDraft ? '#64748B' : '#DC2626',
                          }}
                        >
                          {circ.status || 'DRAFT'}
                        </span>
                      </td>
                      <td style={{ padding: '0.9rem 1rem', fontWeight: 700, color: '#2563EB' }}>
                        {circ.vacancy ? circ.vacancy.toLocaleString() : '1+'}
                      </td>
                      <td style={{ padding: '0.9rem 1rem', color: deadlineInfo?.isExpired ? '#DC2626' : '#64748B' }}>
                        {formatDate(circ.deadline)}
                      </td>
                      <td style={{ padding: '0.9rem 1rem', textAlign: 'right' }}>
                        <Link
                          href={`/circulars/${circ.slug}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            color: '#2563EB',
                            textDecoration: 'none',
                            fontWeight: 600,
                            fontSize: '0.8rem',
                          }}
                          target="_blank"
                        >
                          <ExternalLink size={13} /> View
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}