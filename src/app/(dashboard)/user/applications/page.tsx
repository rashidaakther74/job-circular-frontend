import Link from 'next/link';
import {
  FileText,
  ExternalLink,
  PlusCircle,
  Building2,
  ArrowUpRight,
} from '@/components/common/Icons';
import { getCurrentUser, getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';
import { formatDate, getStatusBadge } from '@/lib/utils';
import { redirect } from 'next/navigation';
import { Hash, CreditCard, Key, User, Download } from 'lucide-react';
import DeleteTrackingButton from '@/components/user/DeleteTrackingButton';
import EditApplicationModal from '@/components/user/EditApplicationModal';

export const revalidate = 0;

export default async function UserApplicationsPage() {
  const user = await getCurrentUser();
  const token = await getAccessToken();

  if (!user || !token) {
    redirect('/login?redirect=/user/applications');
  }

  const res = await apiClient.getUserApplications({ limit: 50 }, token).catch(() => ({ data: [] }));
  const applications = res.data || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', width: '100%', maxWidth: '1050px' }}>

      {/* Page Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        paddingBottom: '1.25rem',
        borderBottom: '1px solid var(--border-subtle, #E2E8F0)',
      }}>
        <div>
          <div style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#2563EB',
            marginBottom: '0.25rem',
          }}>
            Candidate Tracking Workspace
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: 0, letterSpacing: '-0.02em' }}>
            Application Diary
          </h1>
          <p style={{ color: 'var(--text-secondary, #64748B)', fontSize: '0.88rem', margin: '0.3rem 0 0 0' }}>
            Manage submission dates, scheduled exam venues, payment status, and portal credentials.
          </p>
        </div>

        <Link
          href="/circulars"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.65rem 1.2rem',
            fontSize: '0.84rem',
            fontWeight: 700,
            color: '#FFFFFF',
            background: '#2563EB',
            borderRadius: '6px',
            textDecoration: 'none',
            boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)',
          }}
          className="hover:bg-blue-700 transition-colors"
        >
          <PlusCircle size={15} />
          <span>Track New Circular</span>
        </Link>
      </div>

      {applications.length === 0 ? (
        /* Empty State */
        <div style={{
          background: 'var(--bg-card, #FFFFFF)',
          border: '1px solid var(--border-subtle, #E2E8F0)',
          borderRadius: '12px',
          padding: '4rem 2rem',
          textAlign: 'center',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
        }}>
          <div style={{
            width: '3.5rem',
            height: '3.5rem',
            background: '#EFF6FF',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem auto',
            color: '#2563EB',
          }}>
            <FileText size={26} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: '0 0 0.5rem 0' }}>
            No circulars recorded yet
          </h3>
          <p style={{ color: 'var(--text-secondary, #64748B)', fontSize: '0.9rem', maxWidth: '440px', margin: '0 auto 1.75rem auto', lineHeight: 1.6 }}>
            Whenever you submit an application on a government, bank, or private portal, track your roll number, transaction ID, and status right here.
          </p>
          <Link
            href="/circulars"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0.65rem 1.4rem',
              fontSize: '0.85rem',
              fontWeight: 700,
              color: '#FFFFFF',
              background: '#0F172A',
              borderRadius: '6px',
              textDecoration: 'none',
            }}
            className="hover:bg-blue-600 transition-colors"
          >
            Explore Circulars
          </Link>
        </div>
      ) : (
        /* Applications List Cards */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {applications.map((app: any) => {
            const statusBadge = getStatusBadge(app.status);
            return (
              <div
                key={app.id}
                style={{
                  background: 'var(--bg-card, #FFFFFF)',
                  border: '1px solid var(--border-subtle, #E2E8F0)',
                  borderRadius: '10px',
                  padding: '1.25rem 1.5rem',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}>
                  <div style={{ flex: '1 1 300px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.45rem' }}>
                      <span className={`badge ${statusBadge.className}`} style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                        {statusBadge.label}
                      </span>

                      {app.job?.organization?.name && (
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          background: 'var(--bg-subtle, #F8FAFC)',
                          border: '1px solid var(--border-subtle, #E2E8F0)',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '4px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          color: 'var(--text-secondary, #64748B)',
                        }}>
                          <Building2 size={12} color="#2563EB" />
                          <span>{app.job.organization.name}</span>
                        </span>
                      )}

                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted, #94A3B8)' }}>
                        Recorded: {formatDate(app.createdAt)}
                      </span>
                    </div>

                    <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: 0 }}>
                      {app.job?.title || 'Job Circular Position'}
                    </h2>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {/* Admit Card Download Button */}
                    {app.admitCardUrl && (
                      <a
                        href={app.admitCardUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.45rem 0.8rem',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: '#065F46',
                          background: '#ECFDF5',
                          border: '1px solid #A7F3D0',
                          borderRadius: '6px',
                          textDecoration: 'none',
                        }}
                      >
                        <Download size={13} />
                        <span>Download Admit Card ↗️</span>
                      </a>
                    )}

                    {app.job?.applicationUrl && (
                      <a
                        href={app.job.applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.45rem 0.8rem',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: 'var(--text-secondary, #64748B)',
                          background: 'var(--bg-card, #FFFFFF)',
                          border: '1px solid var(--border-strong, #CBD5E1)',
                          borderRadius: '6px',
                          textDecoration: 'none',
                        }}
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
                          gap: '0.3rem',
                          padding: '0.45rem 0.85rem',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: '#FFFFFF',
                          background: '#0F172A',
                          borderRadius: '6px',
                          textDecoration: 'none',
                        }}
                      >
                        <span>View Notice</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    )}

                    {/* Edit Application Modal Trigger */}
                    <EditApplicationModal application={app} token={token} />

                    {/* Safe Client Delete Button */}
                    <DeleteTrackingButton applicationId={app.id} />
                  </div>
                </div>

                {/* Tracking Data Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                  gap: '0.75rem',
                  background: 'var(--bg-subtle, #F8FAFC)',
                  borderRadius: '6px',
                  padding: '0.85rem 1rem',
                  border: '1px solid var(--border-subtle, #E2E8F0)',
                }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary, #64748B)', fontWeight: 700, textTransform: 'uppercase' }}>
                      Status
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginTop: '0.15rem' }}>
                      {app.status}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary, #64748B)', fontWeight: 700, textTransform: 'uppercase' }}>
                      Exam Schedule
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: app.examDate ? '#D97706' : '#64748B', marginTop: '0.15rem' }}>
                      {app.examDate ? formatDate(app.examDate) : 'Not announced'}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary, #64748B)', fontWeight: 700, textTransform: 'uppercase' }}>
                      Deadline
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginTop: '0.15rem' }}>
                      {app.job?.deadline ? formatDate(app.job.deadline) : 'N/A'}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary, #64748B)', fontWeight: 700, textTransform: 'uppercase' }}>
                      Roll / User ID
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Hash size={13} color="#2563EB" />
                      <span>{app.rollNumber || app.trackingNumber || app.portalUserId || 'Not set'}</span>
                    </div>
                  </div>
                </div>

                {/* Candidate Credentials & Payment Info */}
                {(app.paymentTrxId || app.applicationPassword || app.applicationUsername || app.portalPassword || app.transactionId) && (
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    background: '#F8FAFC',
                    padding: '0.75rem 1rem',
                    borderRadius: '6px',
                    border: '1px dashed var(--border-strong, #CBD5E1)',
                    fontSize: '0.8rem',
                  }}>
                    {(app.applicationUsername || app.portalUserId) && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <User size={14} color="#2563EB" />
                        <span style={{ color: 'var(--text-secondary, #64748B)' }}>Username:</span>
                        <strong style={{ color: 'var(--text-primary, #0F172A)', fontFamily: 'monospace' }}>{app.applicationUsername || app.portalUserId}</strong>
                      </div>
                    )}

                    {(app.applicationPassword || app.portalPassword) && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Key size={14} color="#D97706" />
                        <span style={{ color: 'var(--text-secondary, #64748B)' }}>Portal Pass:</span>
                        <strong style={{ color: 'var(--text-primary, #0F172A)', fontFamily: 'monospace' }}>{app.applicationPassword || app.portalPassword}</strong>
                      </div>
                    )}

                    {(app.paymentTrxId || app.transactionId) && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <CreditCard size={14} color="#059669" />
                        <span style={{ color: 'var(--text-secondary, #64748B)' }}>Payment TrxID:</span>
                        <strong style={{ color: 'var(--text-primary, #0F172A)', fontFamily: 'monospace' }}>{app.paymentTrxId || app.transactionId}</strong>
                      </div>
                    )}
                  </div>
                )}

                {app.notes && (
                  <div style={{
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary, #64748B)',
                    background: 'var(--bg-subtle, #F8FAFC)',
                    padding: '0.65rem 0.9rem',
                    borderRadius: '6px',
                    borderLeft: '3px solid #2563EB',
                  }}>
                    <strong style={{ color: 'var(--text-primary, #0F172A)', marginRight: '0.35rem' }}>Diary Notes:</strong>
                    {app.notes}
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