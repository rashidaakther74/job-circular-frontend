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
      <div className="glass-card" style={{
        padding: '2rem',
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(99, 102, 241, 0.1) 100%)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: '#10B981',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: '0.4rem',
            }}>
              <Sparkles size={14} /> Personal Candidate Hub
            </div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
              Welcome back, {user.name.split(' ')[0]}! 👋
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Here is your personal job application tracker, exam dates, and saved circular notices.
            </p>
          </div>

          <Link href="/circulars" className="btn btn-primary">
            Explore Latest Circulars
          </Link>
        </div>
      </div>

      {/* Metrics Counter Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.25rem',
      }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Tracked Applications</span>
            <FileText size={18} color="#10B981" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#10B981' }}>
            {applications.length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Recorded in personal diary
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Saved Bookmarks</span>
            <Bookmark size={18} color="#6366F1" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#6366F1' }}>
            {savedJobs.length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Active circular notices
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Upcoming Exams</span>
            <Calendar size={18} color="#F59E0B" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#F59E0B' }}>
            {applications.filter((a) => a.examDate).length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Scheduled exam dates
          </div>
        </div>
      </div>

      {/* Recent Tracked Applications Table / List */}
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
              Recent Applications in Your Diary
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.825rem' }}>
              Keep your application tracking notes, roll numbers, and payment verification codes organized.
            </p>
          </div>

          <Link href="/user/applications" className="btn btn-outline btn-sm">
            View All Diary Entries <ArrowRight size={14} />
          </Link>
        </div>

        {applications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <FileText size={40} style={{ color: 'var(--text-muted)', margin: '0 auto 0.75rem auto' }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              No Tracked Applications Yet
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              When you apply for a job on the official employer website, click "Mark as Applied" on the circular page to track it here.
            </p>
            <Link href="/circulars" className="btn btn-primary btn-sm">
              Browse Circulars
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {applications.slice(0, 3).map((app) => {
              const statusBadge = getStatusBadge(app.status);
              return (
                <div
                  key={app.id}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.25rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div style={{ flex: '1 1 300px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                      <span className={`badge ${statusBadge.className}`}>
                        {statusBadge.label}
                      </span>
                      {app.job?.organization?.name && (
                        <span className="badge badge-neutral" style={{ fontSize: '0.75rem' }}>
                          <Building2 size={12} /> {app.job.organization.name}
                        </span>
                      )}
                    </div>

                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      {app.job?.title || 'Job Circular Application'}
                    </h3>

                    <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <span>Tracked: {formatDate(app.createdAt)}</span>
                      {app.examDate && (
                        <span style={{ color: '#FBBF24', fontWeight: 600 }}>
                          Exam: {formatDate(app.examDate)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {app.job?.applicationUrl && (
                      <a
                        href={app.job.applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        Official Portal <ExternalLink size={13} />
                      </a>
                    )}
                    {app.job?.slug && (
                      <Link href={`/circulars/${app.job.slug}`} className="btn btn-primary btn-sm">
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
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              Recommended For You
            </h2>
            <Link href="/circulars" style={{ color: '#10B981', fontSize: '0.875rem', fontWeight: 600 }}>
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
