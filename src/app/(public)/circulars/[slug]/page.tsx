import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Building2,
  MapPin,
  Calendar,
  Users,
  ExternalLink,
  FileText,
  ShieldCheck,
  Clock,
  CheckCircle2,
  ChevronRight,
  Briefcase
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import { getAccessToken } from '@/lib/auth';
import { formatDate, getDaysRemaining, getOrgTypeBadge } from '@/lib/utils';
import { Job } from '@/types';

import PersonalTrackerModal from '@/components/public/PersonalTrackerModal';
import OfficialNoticeModal from '@/components/public/OfficialNoticeModal';
import CircularCard from '@/components/public/CircularCard';
import BookmarkButton from '@/components/public/BookmarkButton';

export const revalidate = 0;

export default async function CircularDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const token = await getAccessToken();

  let circular;
  try {
    const res = await apiClient.getJobBySlug(slug, token);
    circular = res.data;
  } catch {
    notFound();
  }

  if (!circular) {
    notFound();
  }

  let relatedCirculars: Job[] = [];
  try {
    const relatedRes = await apiClient.getRelatedJobs(circular.id);
    relatedCirculars = (relatedRes.data || []) as Job[];
  } catch {
    // fallback
  }

  const deadlineInfo = getDaysRemaining(circular.deadline);
  const primaryCategory = circular.categories?.[0];
  const primaryLocation = circular.locations?.[0]?.name || 'Bangladesh';
  const orgBadge = getOrgTypeBadge(circular.organization?.type || 'GOVERNMENT');
  const officialAttachment = circular.attachments?.find((a) => a.type === 'CIRCULAR') || circular.attachments?.[0];
  const officialNoticeUrl = officialAttachment?.url || circular.officialUrl || undefined;

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', width: '100%', padding: '2rem 1.5rem 5rem 1.5rem', boxSizing: 'border-box' }}>
      {/* Centered Main Wrapper */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%' }}>

        {/* Breadcrumb Navigation */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.85rem',
          color: '#64748B',
          marginBottom: '1.75rem',
          flexWrap: 'wrap'
        }}>
          <Link href="/" style={{ color: '#64748B', textDecoration: 'none' }}>Home</Link>
          <ChevronRight size={14} />
          <Link href="/circulars" style={{ color: '#64748B', textDecoration: 'none' }}>Circulars</Link>
          {primaryCategory && (
            <>
              <ChevronRight size={14} />
              <Link href={`/circulars?category=${primaryCategory.slug}`} style={{ color: '#64748B', textDecoration: 'none' }}>
                {primaryCategory.name}
              </Link>
            </>
          )}
          <ChevronRight size={14} />
          <span style={{ color: '#0F172A', fontWeight: 600 }}>{circular.title}</span>
        </nav>

        {/* 2-Column Balanced Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.9fr) minmax(320px, 1fr)',
          gap: '2rem',
          alignItems: 'start'
        }}>

          {/* LEFT COLUMN: Main Circular Information */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', minWidth: 0 }}>

            {/* Header Card */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              padding: '2rem',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
            }}>
              {/* Badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span style={{
                  background: '#EEF2FF',
                  color: '#4F46E5',
                  padding: '0.35rem 0.8rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}>
                  {circular.organization?.verified && <ShieldCheck size={14} />} {orgBadge.label}
                </span>

                {circular.categories?.map((cat) => (
                  <span key={cat.id} style={{
                    background: '#F1F5F9',
                    color: '#475569',
                    padding: '0.35rem 0.8rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>
                    {cat.name}
                  </span>
                ))}

                {circular.publishedAt && (
                  <span style={{ fontSize: '0.8rem', color: '#94A3B8', marginLeft: 'auto' }}>
                    Published: {formatDate(circular.publishedAt)}
                  </span>
                )}
              </div>

              {/* Organization */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                <Building2 size={20} color="#2563EB" />
                <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#334155' }}>
                  {circular.organization?.name}
                </span>
              </div>

              {/* Title */}
              <h1 style={{
                fontSize: '1.85rem',
                fontWeight: 800,
                color: '#0F172A',
                lineHeight: 1.3,
                margin: '0 0 1.5rem 0'
              }}>
                {circular.title}
              </h1>

              {/* Key Details Highlights Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '1rem',
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '1.25rem'
              }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', textTransform: 'uppercase', fontWeight: 700 }}>
                    Total Vacancies
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#059669', marginTop: '0.2rem' }}>
                    {circular.vacancy ? `${circular.vacancy.toLocaleString()} Positions` : 'Multiple Positions'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', textTransform: 'uppercase', fontWeight: 700 }}>
                    Application Deadline
                  </div>
                  <div style={{
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    color: deadlineInfo.isExpired ? '#EF4444' : '#D97706',
                    marginTop: '0.2rem'
                  }}>
                    {formatDate(circular.deadline)}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>
                    ({deadlineInfo.label})
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', textTransform: 'uppercase', fontWeight: 700 }}>
                    Application Fee
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', marginTop: '0.2rem' }}>
                    {circular.applicationFee || 'Free / As per circular'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', textTransform: 'uppercase', fontWeight: 700 }}>
                    Location / Posting
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', marginTop: '0.2rem' }}>
                    {circular.locations?.map((l) => l.name).join(', ') || primaryLocation}
                  </div>
                </div>
              </div>
            </div>

            {/* Description & Rich Text Formatted Sections */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              padding: '2rem',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
            }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Briefcase size={22} color="#2563EB" /> Job Overview & Description
              </h2>

              <div
                className="prose max-w-none text-slate-700 dark:text-slate-300 overflow-x-auto [&>table]:w-full [&>table]:min-w-[500px] [&>table]:border-collapse [&>table]:border [&>table]:border-slate-300 [&>table_th]:border [&>table_th]:border-slate-300 [&>table_th]:bg-slate-50 [&>table_th]:p-2.5 [&>table_th]:text-left [&>table_td]:border [&>table_td]:border-slate-300 [&>table_td]:p-2.5"
                style={{ lineHeight: 1.8, fontSize: '0.96rem' }}
                dangerouslySetInnerHTML={{ __html: circular.description || '' }}
              />

              {circular.responsibilities && (
                <>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '2rem', marginBottom: '0.75rem', color: '#0F172A' }}>
                    Key Responsibilities
                  </h3>
                  <div
                    className="prose max-w-none text-slate-700 dark:text-slate-300 overflow-x-auto [&>table]:w-full [&>table]:border-collapse [&>table]:border [&>table]:border-slate-300 [&>table_th]:border [&>table_th]:p-2 [&>table_td]:border [&>table_td]:p-2"
                    style={{ lineHeight: 1.7, fontSize: '0.95rem' }}
                    dangerouslySetInnerHTML={{ __html: circular.responsibilities }}
                  />
                </>
              )}

              {circular.requirements && (
                <>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '2rem', marginBottom: '0.75rem', color: '#0F172A' }}>
                    Requirements & Qualifications
                  </h3>
                  <div
                    className="prose max-w-none text-slate-700 dark:text-slate-300 overflow-x-auto [&>table]:w-full [&>table]:border-collapse [&>table]:border [&>table]:border-slate-300 [&>table_th]:border [&>table_th]:p-2 [&>table_td]:border [&>table_td]:p-2"
                    style={{ lineHeight: 1.7, fontSize: '0.95rem' }}
                    dangerouslySetInnerHTML={{ __html: circular.requirements }}
                  />
                </>
              )}
            </div>

            {/* Attachments Section */}
            {circular.attachments && circular.attachments.length > 0 && (
              <div style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                padding: '1.75rem',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
              }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FileText size={20} color="#2563EB" /> Official Notice Files
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {circular.attachments.map((att) => (
                    <div
                      key={att.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.9rem 1.1rem',
                        background: '#F8FAFC',
                        border: '1px solid #E2E8F0',
                        borderRadius: '10px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <FileText size={18} color="#64748B" />
                        <span style={{ fontSize: '0.92rem', fontWeight: 600, color: '#1E293B' }}>{att.title}</span>
                      </div>
                      <a
                        href={att.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          background: '#FFFFFF',
                          border: '1px solid #CBD5E1',
                          padding: '0.45rem 0.9rem',
                          borderRadius: '6px',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: '#0F172A',
                          textDecoration: 'none'
                        }}
                      >
                        <ExternalLink size={14} /> View File
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Sidebar */}
          <aside style={{ position: 'sticky', top: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>

            {/* Action Box */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              padding: '1.75rem',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
            }}>
              <div style={{ marginBottom: '1.25rem', borderBottom: '1px solid #F1F5F9', paddingBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.72rem', color: '#64748B', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.05em' }}>
                  Official Portal Gateway
                </span>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', margin: '0.25rem 0 0 0' }}>
                  {circular.organization?.name}
                </h3>
              </div>

              {/* All Buttons Stack */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>

                {/* 1. Official Apply Button */}
                {(circular.applicationUrl || circular.officialUrl) && (
                  <a
                    href={(circular.applicationUrl || circular.officialUrl) ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.6rem',
                      width: '100%',
                      background: '#2563EB',
                      color: '#FFFFFF',
                      padding: '0.85rem 1rem',
                      borderRadius: '8px',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      textDecoration: 'none',
                      boxSizing: 'border-box'
                    }}
                  >
                    <span>Apply on Official Website</span>
                    <ExternalLink size={16} />
                  </a>
                )}

                {/* 2. Personal Diary Tracker */}
                <div style={{ width: '100%' }}>
                  <PersonalTrackerModal
                    circularId={circular.id}
                    circularTitle={circular.title}
                    applicationLink={circular.applicationUrl || circular.officialUrl}
                  />
                </div>

                {/* 3. Official Notice Modal */}
                <div style={{ width: '100%' }}>
                  <OfficialNoticeModal
                    circularTitle={circular.title}
                    officialNoticeUrl={officialNoticeUrl}
                    organizationName={circular.organization?.name || 'Recruiting Body'}
                  />
                </div>

                {/* 4. Bookmark Button */}
                <div style={{ width: '100%' }}>
                  <BookmarkButton
                    circularId={circular.id}
                    initialBookmarked={circular.isSaved}
                    variant="full"
                  />
                </div>
              </div>

              {/* Deadline Status Notification */}
              <div style={{
                marginTop: '1.25rem',
                padding: '0.85rem',
                background: deadlineInfo.isExpired ? '#FEF2F2' : '#FFFBEB',
                border: `1px solid ${deadlineInfo.isExpired ? '#FCA5A5' : '#FCD34D'}`,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                color: deadlineInfo.isExpired ? '#B91C1C' : '#B45309',
                fontSize: '0.82rem',
                fontWeight: 600
              }}>
                <Clock size={16} style={{ flexShrink: 0 }} />
                <span>
                  {deadlineInfo.isExpired
                    ? 'The deadline for this circular has passed.'
                    : `Closes: ${formatDate(circular.deadline)} (${deadlineInfo.label})`}
                </span>
              </div>
            </div>

            {/* Authority Profile Card */}
            {circular.organization && (
              <div style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                padding: '1.5rem',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '8px',
                    background: '#EFF6FF',
                    color: '#2563EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Building2 size={22} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 800, color: '#0F172A' }}>
                      {circular.organization.name}
                    </h4>
                    <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
                      Official Recruiting Body
                    </span>
                  </div>
                </div>

                {circular.organization.description && (
                  <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5, margin: '0 0 1rem 0' }}>
                    {circular.organization.description}
                  </p>
                )}

                {circular.organization.website && (
                  <a
                    href={circular.organization.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      width: '100%',
                      background: '#F8FAFC',
                      border: '1px solid #CBD5E1',
                      padding: '0.6rem',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: '#334155',
                      textDecoration: 'none',
                      boxSizing: 'border-box'
                    }}
                  >
                    <span>Visit Authority Website</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>

        {/* Related Circulars Section */}
        {relatedCirculars.length > 0 && (
          <div style={{ marginTop: '4rem', borderTop: '1px solid #E2E8F0', paddingTop: '2.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.5rem' }}>
              Similar & Related Circulars
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {relatedCirculars.slice(0, 3).map((rel) => (
                <CircularCard key={rel.id} circular={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}