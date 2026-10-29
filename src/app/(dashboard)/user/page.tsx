import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  FileText,
  Bookmark,
  Calendar,
  Sparkles,
  ArrowRight,
  Building2,
  ExternalLink,
} from '@/components/common/Icons';
import { getCurrentUser, getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';
import { formatDate, getStatusBadge } from '@/lib/utils';
import CircularCard from '@/components/public/CircularCard';
import { SlidersHorizontal, ArrowUpRight, Briefcase } from 'lucide-react';

export const revalidate = 0;

export default async function UserDashboardPage() {
  const user = await getCurrentUser();
  const token = await getAccessToken();

  if (!user || !token) {
    redirect('/login?redirect=/user');
  }

  // সমস্ত এপিআই কল করা হচ্ছে
  const [appsRes, savedRes, pJobsRes, prefRes] = await Promise.all([
    apiClient.getUserApplications({ limit: 10 }, token).catch(() => ({ data: [] })),
    apiClient.getUserSavedJobs({ limit: 10 }, token).catch(() => ({ data: [] })),
    apiClient.getPersonalizedJobs({ limit: 6 }, token).catch(() => null),
    apiClient.getUserPreferences(token).catch(() => null),
  ]);

  const applications = (appsRes as any)?.data || [];
  const savedJobs = (savedRes as any)?.data || [];

  // ১. ইউজারের মূল প্রেফারেন্স অবজেক্ট যাচাই
  const prefPayload = (prefRes as any)?.data || prefRes || {};
  const savedCategoryIds: string[] = Array.isArray(prefPayload.categoryIds) ? prefPayload.categoryIds : [];
  const savedKeywords: string[] = Array.isArray(prefPayload.keywords) ? prefPayload.keywords : [];

  // ক্যাটাগরি ও কি-ওয়ার্ড উভয়ই খালি হলে hasActualPreferences = false
  const hasActualPreferences = savedCategoryIds.length > 0 || savedKeywords.length > 0;

  // ২. পারসোনালাইজড জবস হ্যান্ডলিং
  const pJobsPayload = (pJobsRes as any)?.data || pJobsRes || {};
  const rawJobsList = Array.isArray(pJobsPayload.jobs)
    ? pJobsPayload.jobs
    : Array.isArray(pJobsPayload)
      ? pJobsPayload
      : [];

  // ইউজার যদি সব ডিলিট করে দেয়, তবে কোনো জব দেখাবে না (খালি অ্যারে)
  const displayJobs = hasActualPreferences ? rawJobsList : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>

      {/* Welcome Banner */}
      <div
        style={{
          background: 'var(--bg-card, #FFFFFF)',
          border: '1px solid var(--border-subtle, #E2E8F0)',
          borderRadius: '12px',
          padding: '2rem 2.25rem',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.03)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #0F172A 0%, #2563EB 100%)',
          }}
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: '#EFF6FF',
                border: '1px solid #DBEAFE',
                padding: '0.3rem 0.75rem',
                color: '#2563EB',
                fontSize: '0.74rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '0.75rem',
                borderRadius: '4px',
              }}
            >
              <Sparkles size={14} /> Personal Candidate Hub
            </div>
            <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: '0 0 0.4rem 0', letterSpacing: '-0.025em' }}>
              Welcome back, {user.name ? user.name.split(' ')[0] : 'Candidate'}! 👋
            </h1>
            <p style={{ color: 'var(--text-secondary, #64748B)', fontSize: '0.94rem', margin: 0, lineHeight: 1.5 }}>
              Here is your personal job application tracker, exam dates, and curated circular recommendations.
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
              borderRadius: '8px',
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

      {/* Metrics Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
        }}
      >
        <div
          style={{
            background: 'var(--bg-card, #FFFFFF)',
            border: '1px solid var(--border-subtle, #E2E8F0)',
            borderRadius: '12px',
            padding: '1.75rem',
            boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #64748B)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Tracked Applications
            </span>
            <div
              style={{
                width: '2.25rem',
                height: '2.25rem',
                background: '#EFF6FF',
                border: '1px solid #DBEAFE',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#2563EB',
              }}
            >
              <FileText size={16} />
            </div>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', lineHeight: 1.1 }}>
            {applications.length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94A3B8)', marginTop: '0.45rem', fontWeight: 600 }}>
            Recorded in personal diary
          </div>
        </div>

        <div
          style={{
            background: 'var(--bg-card, #FFFFFF)',
            border: '1px solid var(--border-subtle, #E2E8F0)',
            borderRadius: '12px',
            padding: '1.75rem',
            boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #64748B)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Saved Bookmarks
            </span>
            <div
              style={{
                width: '2.25rem',
                height: '2.25rem',
                background: 'var(--bg-subtle, #F8FAFC)',
                border: '1px solid var(--border-subtle, #E2E8F0)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary, #0F172A)',
              }}
            >
              <Bookmark size={16} />
            </div>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', lineHeight: 1.1 }}>
            {savedJobs.length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94A3B8)', marginTop: '0.45rem', fontWeight: 600 }}>
            Active circular notices
          </div>
        </div>

        <div
          style={{
            background: 'var(--bg-card, #FFFFFF)',
            border: '1px solid var(--border-subtle, #E2E8F0)',
            borderRadius: '12px',
            padding: '1.75rem',
            boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #64748B)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Upcoming Exams
            </span>
            <div
              style={{
                width: '2.25rem',
                height: '2.25rem',
                background: '#FEF3C7',
                border: '1px solid #FDE68A',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#D97706',
              }}
            >
              <Calendar size={16} />
            </div>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', lineHeight: 1.1 }}>
            {applications.filter((a: any) => a.examDate).length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94A3B8)', marginTop: '0.45rem', fontWeight: 600 }}>
            Scheduled exam dates
          </div>
        </div>
      </div>

      {/* Jobs For You Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem' }}>
              <Sparkles size={18} color="#2563EB" />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                Jobs For You
              </h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', margin: 0 }}>
              Curated circulars matching your target categories and skills profile.
            </p>
          </div>

          <Link
            href="/user/preferences"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 0.9rem',
              borderRadius: '6px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--text-secondary)',
              textDecoration: 'none',
            }}
            className="hover:border-blue-600 hover:text-blue-600 transition-colors"
          >
            <SlidersHorizontal size={13} />
            <span>Edit Preferences</span>
          </Link>
        </div>

        {/* কোনো ক্যাটাগরি বা কি-ওয়ার্ড না থাকলে এই ব্যানার আসবে */}
        {!hasActualPreferences ? (
          <div
            style={{
              background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
              border: '1.5px solid #93C5FD',
              borderRadius: '10px',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <div style={{ fontWeight: 800, color: '#1E40AF', fontSize: '0.95rem', marginBottom: '0.2rem' }}>
                🎯 Personalize your job notifications!
              </div>
              <div style={{ color: '#1E3A8A', fontSize: '0.85rem' }}>
                You have not selected any job categories or keywords yet. Set your preferences to receive tailored circular alerts.
              </div>
            </div>
            <Link
              href="/user/preferences"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: '#2563EB',
                color: '#FFFFFF',
                padding: '0.55rem 1.15rem',
                borderRadius: '6px',
                fontSize: '0.82rem',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 2px 6px rgba(37, 99, 235, 0.25)',
              }}
            >
              <span>Set Preferences Now</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        ) : displayJobs.length === 0 ? (
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '10px',
              padding: '3rem 1.5rem',
              textAlign: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <div
              style={{
                width: '3rem',
                height: '3rem',
                background: 'var(--bg-subtle)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.75rem auto',
                color: 'var(--text-muted)',
              }}
            >
              <Briefcase size={22} />
            </div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.35rem 0' }}>
              No Matching Circulars Found
            </h4>
            <p style={{ fontSize: '0.85rem', maxWidth: '420px', margin: '0 auto 1.25rem auto' }}>
              There are currently no active circulars matching your target categories or keywords.
            </p>
            <Link
              href="/circulars"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#2563EB',
                textDecoration: 'none',
              }}
            >
              Explore all public notices <ArrowUpRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="grid-responsive">
            {displayJobs.map((circ: any) => (
              <CircularCard key={circ.id} circular={circ} />
            ))}
          </div>
        )}
      </div>

      {/* Applications Diary Table */}
      <div
        style={{
          background: 'var(--bg-card, #FFFFFF)',
          border: '1px solid var(--border-subtle, #E2E8F0)',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.5rem',
            borderBottom: '1px solid var(--border-subtle, #E2E8F0)',
            paddingBottom: '1.25rem',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: '0 0 0.35rem 0' }}>
              Recent Applications in Your Diary
            </h2>
            <p style={{ color: 'var(--text-secondary, #64748B)', fontSize: '0.84rem', margin: 0 }}>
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
              color: 'var(--text-primary, #0F172A)',
              background: 'var(--bg-card, #FFFFFF)',
              border: '1px solid var(--border-subtle, #E2E8F0)',
              borderRadius: '6px',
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
            <div
              style={{
                width: '3.5rem',
                height: '3.5rem',
                background: 'var(--bg-subtle, #F8FAFC)',
                border: '1px solid var(--border-subtle, #E2E8F0)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto',
                color: 'var(--text-muted, #94A3B8)',
              }}
            >
              <FileText size={24} />
            </div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', marginBottom: '0.4rem' }}>
              No Tracked Applications Yet
            </h4>
            <p style={{ color: 'var(--text-secondary, #64748B)', fontSize: '0.86rem', maxWidth: '440px', margin: '0 auto 1.5rem auto', lineHeight: 1.5 }}>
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
                borderRadius: '6px',
                textDecoration: 'none',
              }}
              className="hover:opacity-95 transition-opacity"
            >
              Browse Circulars
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {applications.slice(0, 3).map((app: any) => {
              const statusBadge = getStatusBadge(app.status);
              return (
                <div
                  key={app.id}
                  style={{
                    background: 'var(--bg-subtle, #F8FAFC)',
                    border: '1px solid var(--border-subtle, #E2E8F0)',
                    borderRadius: '8px',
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
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            background: 'var(--bg-card, #FFFFFF)',
                            border: '1px solid var(--border-subtle, #E2E8F0)',
                            borderRadius: '4px',
                            padding: '0.2rem 0.55rem',
                            fontSize: '0.74rem',
                            fontWeight: 600,
                            color: 'var(--text-secondary, #64748B)',
                          }}
                        >
                          <Building2 size={12} color="#2563EB" /> {app.job.organization.name}
                        </span>
                      )}
                    </div>

                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: '0 0 0.35rem 0' }}>
                      {app.job?.title || 'Job Circular Application'}
                    </h3>

                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary, #64748B)', display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                      <span>Tracked: <strong style={{ color: 'var(--text-secondary, #64748B)' }}>{formatDate(app.createdAt)}</strong></span>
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
                          color: 'var(--text-secondary, #64748B)',
                          background: 'var(--bg-card, #FFFFFF)',
                          border: '1px solid var(--border-strong, #CBD5E1)',
                          borderRadius: '6px',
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
                          borderRadius: '6px',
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

    </div>
  );
}