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
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      width: '100%',
      maxWidth: '1240px',
      margin: '0 auto',
      padding: '1.5rem 1rem 3rem 1rem',
      boxSizing: 'border-box',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
    }}>

      {/* ১. ওয়েলকাম ব্যানার ও অ্যাকশন বাটন */}
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        border: '1px solid #E2E8F0',
        padding: '1.75rem',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
        boxSizing: 'border-box'
      }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem'
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: '#EFF6FF',
              border: '1px solid #DBEAFE',
              color: '#1D4ED8',
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              padding: '0.3rem 0.75rem',
              borderRadius: '9999px',
              marginBottom: '0.75rem'
            }}>
              <ShieldCheck size={14} color="#2563EB" />
              <span>Publisher & Admin Command Center</span>
            </div>
            <h1 style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              color: '#0F172A',
              margin: '0 0 0.35rem 0',
              letterSpacing: '-0.02em',
              lineHeight: 1.25
            }}>
              Job Circular Publishing Operations
            </h1>
            <p style={{ color: '#64748B', fontSize: '0.85rem', margin: 0 }}>
              Logged in as <strong style={{ color: '#1E293B' }}>{user?.name || 'System Administrator'}</strong> ({user?.role || 'ADMIN'}) — Connected to live database.
            </p>
          </div>

          <Link
            href="/admin/circulars/new"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              minHeight: '44px',
              padding: '0.65rem 1.4rem',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#FFFFFF',
              backgroundColor: '#2563EB',
              borderRadius: '10px',
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(37, 99, 235, 0.28)',
              boxSizing: 'border-box',
              flexShrink: 0
            }}
          >
            <PlusCircle size={18} />
            <span>Post New Circular</span>
          </Link>
        </div>
      </div>

      {/* ২. এনালিটিক্স ও ৪টি মেট্রিক্স কার্ড (ডেস্কটপে ৪টি পাশাপাশি, মোবাইলে নিচে নিচে) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.25rem',
        width: '100%',
        boxSizing: 'border-box'
      }}>

        {/* Metric 1 */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          border: '1px solid #E2E8F0',
          padding: '1.5rem',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748B' }}>Active Published</span>
            <div style={{ padding: '0.45rem', backgroundColor: '#ECFDF5', borderRadius: '8px', color: '#059669', display: 'flex' }}>
              <FileText size={18} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', lineHeight: 1 }}>
              {(overview?.publishedJobs ?? 0).toLocaleString()}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.65rem', paddingTop: '0.65rem', borderTop: '1px solid #F1F5F9' }}>
              <span style={{ fontWeight: 700, color: '#D97706' }}>{overview?.draftJobs ?? 0}</span> drafts / <span style={{ fontWeight: 700, color: '#DC2626' }}>{overview?.closedJobs ?? 0}</span> closed
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          border: '1px solid #E2E8F0',
          padding: '1.5rem',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748B' }}>Total Vacancies</span>
            <div style={{ padding: '0.45rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: '#2563EB', display: 'flex' }}>
              <Users size={18} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#2563EB', lineHeight: 1 }}>
              {(overview?.totalVacancies ?? 0).toLocaleString()}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.65rem', paddingTop: '0.65rem', borderTop: '1px solid #F1F5F9' }}>
              Across all active positions
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          border: '1px solid #E2E8F0',
          padding: '1.5rem',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748B' }}>Tracked Applications</span>
            <div style={{ padding: '0.45rem', backgroundColor: '#F5F3FF', borderRadius: '8px', color: '#7C3AED', display: 'flex' }}>
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', lineHeight: 1 }}>
              {(overview?.totalApplications ?? 0).toLocaleString()}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.65rem', paddingTop: '0.65rem', borderTop: '1px solid #F1F5F9' }}>
              Candidate diary entries
            </div>
          </div>
        </div>

        {/* Metric 4 */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          border: '1px solid #E2E8F0',
          padding: '1.5rem',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748B' }}>Saved Bookmarks</span>
            <div style={{ padding: '0.45rem', backgroundColor: '#FFFBEB', borderRadius: '8px', color: '#D97706', display: 'flex' }}>
              <Bookmark size={18} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', lineHeight: 1 }}>
              {(overview?.totalSavedJobs ?? 0).toLocaleString()}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.65rem', paddingTop: '0.65rem', borderTop: '1px solid #F1F5F9' }}>
              Candidate saved circulars
            </div>
          </div>
        </div>

      </div>

      {/* ৩. পাবলিশড সার্কুলার টেবিল কার্ড */}
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        border: '1px solid #E2E8F0',
        padding: '1.5rem',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
        boxSizing: 'border-box'
      }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.25rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid #F1F5F9'
        }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.25rem 0' }}>
              Live Published Circulars
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.82rem', margin: 0 }}>
              Manage, monitor, and inspect circular notices published on CareerPulse.
            </p>
          </div>

          <Link
            href="/admin/circulars"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#2563EB',
              textDecoration: 'none',
              padding: '0.45rem 0.9rem',
              backgroundColor: '#EFF6FF',
              borderRadius: '8px',
              border: '1px solid #DBEAFE'
            }}
          >
            <span>View All Circulars</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* রেসপনসিভ হরিজন্টাল স্ক্রল কন্টেইনার */}
        <div style={{ overflowX: 'auto', width: '100%' }}>
          <table style={{ width: '100%', minWidth: '700px', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #E2E8F0', color: '#64748B', backgroundColor: '#F8FAFC' }}>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Position / Title</th>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Organization</th>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Status</th>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Vacancies</th>
                <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Deadline</th>
                <th style={{ padding: '0.85rem 1rem', textAlign: 'right', fontWeight: 700 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {circulars.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '3rem 1rem', textAlign: 'center', color: '#94A3B8' }}>
                    No circulars found. Create your first circular using the button above.
                  </td>
                </tr>
              ) : (
                circulars.map((circ: any) => {
                  const deadlineInfo = getDaysRemaining(circ?.deadline);
                  const isPublished = circ?.status === 'PUBLISHED';
                  const isDraft = circ?.status === 'DRAFT';

                  return (
                    <tr key={circ.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                      <td style={{ padding: '1rem', fontWeight: 700, color: '#0F172A', maxWidth: '280px' }}>
                        <Link
                          href={`/circulars/${circ.slug}`}
                          style={{ color: '#0F172A', textDecoration: 'none' }}
                          target="_blank"
                        >
                          {circ.title}
                        </Link>
                      </td>
                      <td style={{ padding: '1rem', color: '#475569', fontWeight: 500 }}>
                        {circ.organization?.name || 'N/A'}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '0.25rem 0.65rem',
                          borderRadius: '9999px',
                          backgroundColor: isPublished ? '#ECFDF5' : isDraft ? '#F1F5F9' : '#FEF2F2',
                          color: isPublished ? '#059669' : isDraft ? '#64748B' : '#DC2626',
                          border: `1px solid ${isPublished ? '#A7F3D0' : isDraft ? '#E2E8F0' : '#FECACA'}`
                        }}>
                          {circ.status || 'DRAFT'}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', fontWeight: 800, color: '#2563EB' }}>
                        {circ.vacancy ? circ.vacancy.toLocaleString() : '1+'}
                      </td>
                      <td style={{ padding: '1rem', color: deadlineInfo?.isExpired ? '#DC2626' : '#64748B', fontWeight: 600 }}>
                        {formatDate(circ.deadline)}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>
                        <Link
                          href={`/circulars/${circ.slug}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            color: '#2563EB',
                            textDecoration: 'none',
                            fontWeight: 700,
                            fontSize: '0.8rem'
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