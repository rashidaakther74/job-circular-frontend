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
  Coins, 
  GraduationCap, 
  Clock, 
  CheckCircle2, 
  ArrowLeft,
  Share2,
  AlertCircle
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import { getAccessToken } from '@/lib/auth';
import { formatDate, getDaysRemaining, getOrgTypeBadge } from '@/lib/utils';
import { Job } from '@/types';
import BookmarkButton from '@/components/public/BookmarkButton';
import PersonalTrackerModal from '@/components/public/PersonalTrackerModal';
import OfficialNoticeModal from '@/components/public/OfficialNoticeModal';
import CircularCard from '@/components/public/CircularCard';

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
    <div className="circular-detail-page" style={{ padding: '2.5rem 0 5rem 0' }}>
      <div className="container">
        {/* Breadcrumbs */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          marginBottom: '1.5rem',
        }} className="circular-detail-breadcrumbs">
          <Link href="/" style={{ color: 'inherit' }}>Home</Link>
          <span>/</span>
          <Link href="/circulars" style={{ color: 'inherit' }}>Circulars</Link>
          <span>/</span>
          {primaryCategory && (
            <>
              <Link href={`/circulars?category=${primaryCategory.slug}`} style={{ color: 'inherit' }}>
                {primaryCategory.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span style={{ color: 'var(--text-secondary)' }}>{circular.title}</span>
        </div>

        {/* Main Grid: Details on Left (2/3), Action Bar on Right (1/3) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(300px, 360px)',
          gap: '2.5rem',
          alignItems: 'start',
        }} className="details-layout">
          {/* Main Details Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header Card */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem', alignItems: 'center' }}>
                <span className={`badge ${orgBadge.className}`}>
                  {circular.organization?.verified && <ShieldCheck size={13} />} {orgBadge.label}
                </span>
                {circular.categories?.map((cat) => (
                  <span key={cat.id} className="badge badge-neutral">
                    {cat.name}
                  </span>
                ))}
                {circular.publishedAt && (
                  <span className="badge badge-neutral">
                    Published: {formatDate(circular.publishedAt)}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                <Building2 size={18} color="#10B981" />
                <span style={{ fontSize: '1.05rem' }}>{circular.organization?.name}</span>
                {circular.organization?.verified && (
                  <span title="Verified Official Body">
                    <ShieldCheck size={16} color="#10B981" />
                  </span>
                )}
              </div>

              <h1 style={{
                fontSize: '1.85rem',
                fontWeight: 800,
                lineHeight: 1.3,
                marginBottom: '1.5rem',
                color: 'var(--text-primary)',
              }}>
                {circular.title}
              </h1>

              {/* Key Highlights Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
              }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Total Vacancies
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10B981', marginTop: '0.2rem' }}>
                    {circular.vacancy ? `${circular.vacancy.toLocaleString()} Positions` : 'Multiple Positions'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Application Deadline
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: deadlineInfo.isExpired ? '#F43F5E' : '#FBBF24', marginTop: '0.2rem' }}>
                    {formatDate(circular.deadline)}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    ({deadlineInfo.label})
                  </div>
                </div>

                {circular.applicationFee && (
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                      Application Fee
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                      {circular.applicationFee}
                    </div>
                  </div>
                )}

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Location / Posting
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                    {circular.locations?.map((l) => l.name).join(', ') || primaryLocation}
                  </div>
                </div>
              </div>
            </div>

            {/* Description & Official Details */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '1rem', color: '#10B981' }}>
                Job Overview & Description
              </h2>
              <div style={{
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                fontSize: '0.95rem',
                whiteSpace: 'pre-line',
              }}>
                {circular.description}
              </div>

              {circular.responsibilities && (
                <>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '2rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                    Key Responsibilities
                  </h3>
                  <div style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    fontSize: '0.95rem',
                    whiteSpace: 'pre-line',
                  }}>
                    {circular.responsibilities}
                  </div>
                </>
              )}

              {circular.requirements && (
                <>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '2rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                    Requirements & Qualifications
                  </h3>
                  <div style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    fontSize: '0.95rem',
                    whiteSpace: 'pre-line',
                  }}>
                    {circular.requirements}
                  </div>
                </>
              )}

              {circular.eligibility && (
                <>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '2rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                    Eligibility & Quotas
                  </h3>
                  <div style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    fontSize: '0.95rem',
                    whiteSpace: 'pre-line',
                  }}>
                    {circular.eligibility}
                  </div>
                </>
              )}

              {circular.applicationProcess && (
                <>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '2rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                    Application Process & Guidelines
                  </h3>
                  <div style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    fontSize: '0.95rem',
                    whiteSpace: 'pre-line',
                  }}>
                    {circular.applicationProcess}
                  </div>
                </>
              )}
            </div>

            {/* Official Attachments List */}
            {circular.attachments && circular.attachments.length > 0 && (
              <div className="glass-card" style={{ padding: '1.75rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FileText size={18} color="#10B981" /> Official Notice Files & Scans
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {circular.attachments.map((att) => (
                    <div
                      key={att.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.75rem 1rem',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FileText size={16} color="#10B981" />
                        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{att.title}</span>
                        <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>{att.type}</span>
                      </div>
                      <a
                        href={att.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                        style={{ gap: '0.35rem' }}
                      >
                        <ExternalLink size={13} /> Open
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Action Sidebar (Sticky) */}
          <aside style={{ position: 'sticky', top: '5.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Primary Action Card */}
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                  Official Gateway
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                  {circular.organization?.name}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {circular.applicationUrl ? (
                  <a
                    href={circular.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg"
                    style={{ width: '100%', gap: '0.6rem' }}
                  >
                    <ExternalLink size={18} /> Apply on Official Website
                  </a>
                ) : circular.officialUrl ? (
                  <a
                    href={circular.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg"
                    style={{ width: '100%', gap: '0.6rem' }}
                  >
                    <ExternalLink size={18} /> Visit Official Portal
                  </a>
                ) : null}

                {/* Mark as Applied Modal Trigger */}
                <PersonalTrackerModal
                  circularId={circular.id}
                  circularTitle={circular.title}
                  applicationLink={circular.applicationUrl || circular.officialUrl}
                />

                {/* View Official Notice Modal */}
                <OfficialNoticeModal
                  circularTitle={circular.title}
                  officialNoticeUrl={officialNoticeUrl}
                  organizationName={circular.organization?.name || 'Recruiting Body'}
                />

                {/* Bookmark Button */}
                <div style={{ marginTop: '0.5rem' }}>
                  <BookmarkButton
                    circularId={circular.id}
                    initialBookmarked={circular.isSaved}
                    variant="full"
                  />
                </div>
              </div>

              {/* Deadline countdown reminder */}
              <div style={{
                marginTop: '1.5rem',
                padding: '0.85rem',
                background: deadlineInfo.isExpired ? 'rgba(244, 63, 94, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                border: `1px solid ${deadlineInfo.isExpired ? 'rgba(244, 63, 94, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`,
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.825rem',
                color: deadlineInfo.isExpired ? '#FB7185' : '#FBBF24',
              }}>
                <Clock size={16} style={{ flexShrink: 0 }} />
                <span>
                  {deadlineInfo.isExpired
                    ? 'The deadline for this circular has passed.'
                    : `Application closes on ${formatDate(circular.deadline)} (${deadlineInfo.label}).`}
                </span>
              </div>
            </div>

            {/* Organization Identity Card */}
            {circular.organization && (
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10B981',
                  }}>
                    <Building2 size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>{circular.organization.name}</h3>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {circular.organization.website || 'Official Appointing Authority'}
                    </div>
                  </div>
                </div>

                {circular.organization.description && (
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem' }}>
                    {circular.organization.description}
                  </p>
                )}

                {circular.organization.website && (
                  <a
                    href={circular.organization.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                    style={{ width: '100%', gap: '0.4rem', fontSize: '0.8rem' }}
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>

        {/* Related Circulars */}
        {relatedCirculars.length > 0 && (
          <div style={{ marginTop: '4rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '3rem' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Similar & Related Circulars
            </h2>
            <div className="grid-responsive">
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
