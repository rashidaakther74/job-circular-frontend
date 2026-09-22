import Link from 'next/link';
import { 
  FileText, 
  ExternalLink, 
  Calendar, 
  Clock, 
  PlusCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Building2 
} from '@/components/common/Icons';
import { getCurrentUser } from '@/lib/auth';
import { getPersonalApplications } from '@/lib/data-store';
import { formatDate, getStatusBadge } from '@/lib/utils';

export default async function UserApplicationsPage() {
  const user = await getCurrentUser() || {
    id: 'user-demo',
    name: 'Rahim Ahmed',
    email: 'seeker@careerpulse.com',
    role: 'USER',
  };

  const applications = await getPersonalApplications(user.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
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
            My Application Diary & Tracker
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Your personal record keeper for all submitted job applications, roll numbers, and examination schedules.
          </p>
        </div>

        <Link href="/circulars" className="btn btn-primary">
          <PlusCircle size={16} /> Track New Application
        </Link>
      </div>

      {applications.length === 0 ? (
        <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <FileText size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            Your Application Diary is Empty
          </h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', margin: '0 auto 1.5rem auto' }}>
            When you complete an application on any official government or bank portal, record your submission details here for safe keeping.
          </p>
          <Link href="/circulars" className="btn btn-primary">
            Find Job Circulars
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {applications.map((app: any) => {
            const statusBadge = getStatusBadge(app.status);
            return (
              <div
                key={app.id}
                className="glass-card"
                style={{ padding: '1.75rem' }}
              >
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  marginBottom: '1rem',
                }}>
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span className={`badge ${statusBadge.className}`}>
                        {statusBadge.label}
                      </span>
                      {app.circular?.organization?.name && (
                        <span className="badge badge-neutral">
                          <Building2 size={12} /> {app.circular.organization.name}
                        </span>
                      )}
                      <span className="badge badge-neutral">
                        Applied on: {formatDate(app.appliedDate)}
                      </span>
                    </div>

                    <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                      {app.circular?.title || 'Job Circular Position'}
                    </h2>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {app.circular?.applicationLink && (
                      <a
                        href={app.circular.applicationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        Official Portal <ExternalLink size={13} />
                      </a>
                    )}
                    {app.circular?.slug && (
                      <Link href={`/circulars/${app.circular.slug}`} className="btn btn-primary btn-sm">
                        View Circular
                      </Link>
                    )}
                  </div>
                </div>

                {/* Candidate diary details grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '1rem',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '1.25rem',
                }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                      Roll / User ID
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                      {app.rollNumber || 'Not recorded'}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                      Exam / Viva Schedule
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: app.examDate ? '#FBBF24' : 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      {app.examDate ? formatDate(app.examDate) : 'Not announced yet'}
                    </div>
                  </div>

                  {app.admitCardUrl && (
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                        Admit Card Download
                      </div>
                      <a
                        href={app.admitCardUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '0.9rem', color: '#10B981', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}
                      >
                        Download Admit Card <ExternalLink size={13} />
                      </a>
                    </div>
                  )}
                </div>

                {/* Tracking Notes */}
                {app.trackingNotes && (
                  <div style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    background: 'rgba(255, 255, 255, 0.02)',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    borderLeft: '3px solid #10B981',
                  }}>
                    <strong>Diary Notes:</strong> {app.trackingNotes}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
