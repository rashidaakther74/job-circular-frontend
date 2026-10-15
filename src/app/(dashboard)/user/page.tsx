import Link from 'next/link';
import {
  FileText,
  Bookmark,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink,
  Building2,
  Sparkles,
  AlertCircle
} from '@/components/common/Icons';
import { getCurrentUser, getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';
import { formatDate, getStatusBadge } from '@/lib/utils';
import CircularCard from '@/components/public/CircularCard';
import { redirect } from 'next/navigation';

export const revalidate = 0;

export default async function UserDashboardPage() {
  const user = await getCurrentUser();
  const token = await getAccessToken();

  if (!user || !token) {
    redirect('/login?redirect=/user');
  }

  const [appsRes, savedRes, jobsRes] = await Promise.all([
    apiClient.getUserApplications({ limit: 10 }, token).catch(() => ({ data: [] })),
    apiClient.getUserSavedJobs({ limit: 10 }, token).catch(() => ({ data: [] })),
    apiClient.getJobs({ limit: 2 }, token).catch(() => ({ data: [] })),
  ]);

  const applications = appsRes.data || [];
  const savedJobs = savedRes.data || [];
  const recommendedCirculars = jobsRes.data || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

      {/* Welcome Banner */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        padding: '2.25rem 2.5rem',
        boxShadow: '0 4px 20px rgba(15, 23, 42, 0.03)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Top Accent Strip */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, #0F172A 0%, #2563EB 100%)',
        }} />

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'var(--secondary-light)',
              border: '1px solid #DBEAFE',
              padding: '0.3rem 0.75rem',
              color: '#2563EB',
              fontSize: '0.74rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '0.75rem',
            }}>
              <Sparkles size={14} /> Personal Candidate Hub
            </div>
            <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.4rem 0', letterSpacing: '-0.025em' }}>
              Welcome back, {user.name.split(' ')[0]}! 👋
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', margin: 0, lineHeight: 1.5 }}>
              Here is your personal job application tracker, exam dates, and saved circular notices.
            </p>
          </div>

          <Link
            href="/circulars"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0.75rem 1.6rem',
              fontSize: '0.86rem',
              fontWeight: 700,
              color: '#FFFFFF',
              background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
              border: 'none',
              textDecoration: 'none',
              letterSpacing: '0.02em',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.25)',
            }}
            className="hover:opacity-95 transition-opacity"
          >
            Explore Latest Circulars
          </Link>
        </div>
      </div>

      {/* Metrics Counter Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.5rem',
      }}>
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          padding: '1.75rem',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Tracked Applications
            </span>
            <div style={{
              width: '2.25rem',
              height: '2.25rem',
              background: 'var(--secondary-light)',
              border: '1px solid #DBEAFE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#2563EB',
            }}>
              <FileText size={16} />
            </div>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {applications.length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.45rem', fontWeight: 600 }}>
            Recorded in personal diary
          </div>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          padding: '1.75rem',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Saved Bookmarks
            </span>
            <div style={{
              width: '2.25rem',
              height: '2.25rem',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-primary)',
            }}>
              <Bookmark size={16} />
            </div>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {savedJobs.length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.45rem', fontWeight: 600 }}>
            Active circular notices
          </div>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          padding: '1.75rem',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Upcoming Exams
            </span>
            <div style={{
              width: '2.25rem',
              height: '2.25rem',
              background: '#FEF3C7',
              border: '1px solid #FDE68A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#D97706',
            }}>
              <Calendar size={16} />
            </div>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {applications.filter((a) => a.examDate).length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.45rem', fontWeight: 600 }}>
            Scheduled exam dates
          </div>
        </div>
      </div>

      {/* Recent Tracked Applications Table / List */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        padding: '2rem',
        boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '1.25rem',
        }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.35rem 0' }}>
              Recent Applications in Your Diary
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', margin: 0 }}>
              Keep your application tracking notes, roll numbers, and payment verification codes organized.
            </p>
          </div>

          <Link
            href="/user/applications"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.55rem 1rem',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              textDecoration: 'none',
            }}
            className="hover:border-blue-600 hover:text-blue-600 transition-colors"
          >
            <span>View All Diary Entries</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {applications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
            <div style={{
              width: '3.5rem',
              height: '3.5rem',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto',
              color: 'var(--text-muted)',
            }}>
              <FileText size={24} />
            </div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              No Tracked Applications Yet
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', maxWidth: '440px', margin: '0 auto 1.5rem auto', lineHeight: 1.5 }}>
              When you apply for a job on the official employer website, click "Mark as Applied" on the circular page to track it here.
            </p>
            <Link
              href="/circulars"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.65rem 1.4rem',
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#FFFFFF',
                background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                textDecoration: 'none',
              }}
              className="hover:opacity-95 transition-opacity"
            >
              Browse Circulars
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {applications.slice(0, 3).map((app) => {
              const statusBadge = getStatusBadge(app.status);
              return (
                <div
                  key={app.id}
                  style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                  className="hover:border-blue-300 transition-colors"
                >
                  <div style={{ flex: '1 1 300px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <span className={`badge ${statusBadge.className}`} style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                        {statusBadge.label}
                      </span>
                      {app.job?.organization?.name && (
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border-subtle)',
                          padding: '0.2rem 0.55rem',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          color: 'var(--text-secondary)',
                        }}>
                          <Building2 size={12} color="#2563EB" /> {app.job.organization.name}
                        </span>
                      )}
                    </div>

                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.35rem 0' }}>
                      {app.job?.title || 'Job Circular Application'}
                    </h3>

                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                      <span>Tracked: <strong style={{ color: 'var(--text-secondary)' }}>{formatDate(app.createdAt)}</strong></span>
                      {app.examDate && (
                        <span style={{ color: '#D97706', fontWeight: 700 }}>
                          Exam: {formatDate(app.examDate)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    {app.job?.applicationUrl && (
                      <a
                        href={app.job.applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.5rem 0.85rem',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: 'var(--text-secondary)',
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border-strong)',
                          textDecoration: 'none',
                        }}
                        className="hover:border-blue-600 hover:text-blue-600 transition-colors"
                      >
                        <span>Official Portal</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                    {app.job?.slug && (
                      <Link
                        href={`/circulars/${app.job.slug}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          padding: '0.5rem 1rem',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: '#FFFFFF',
                          background: '#0F172A',
                          border: 'none',
                          textDecoration: 'none',
                        }}
                        className="hover:bg-blue-600 transition-colors"
                      >
                        View Notice
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recommended Circulars */}
      {recommendedCirculars.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              Recommended For You
            </h2>
            <Link
              href="/circulars"
              style={{
                color: '#2563EB',
                fontSize: '0.85rem',
                fontWeight: 700,
                textDecoration: 'none',
              }}
              className="hover:underline"
            >
              Explore All →
            </Link>
          </div>

          <div className="grid-responsive">
            {recommendedCirculars.map((circ) => (
              <CircularCard key={circ.id} circular={circ} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}