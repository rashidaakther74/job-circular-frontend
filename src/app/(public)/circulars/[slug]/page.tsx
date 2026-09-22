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
import { getCircularBySlug, getAllCirculars } from '@/lib/data-store';
import { formatDate, getDaysRemaining, getOrgTypeBadge } from '@/lib/utils';
import BookmarkButton from '@/components/public/BookmarkButton';
import PersonalTrackerModal from '@/components/public/PersonalTrackerModal';
import OfficialNoticeModal from '@/components/public/OfficialNoticeModal';
import CircularCard from '@/components/public/CircularCard';

export default async function CircularDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const circular = await getCircularBySlug(slug);

  if (!circular) {
    notFound();
  }

  const allCirculars = await getAllCirculars();
  const relatedCirculars = allCirculars
    .filter((c) => c.category.slug === circular.category.slug && c.id !== circular.id)
    .slice(0, 3);

  const deadlineInfo = getDaysRemaining(circular.applicationDeadline);
  const orgBadge = getOrgTypeBadge(circular.organization.type);

  return (
    <div style={{ padding: '2.5rem 0 5rem 0' }}>
      <div className="container">
        {/* Breadcrumbs */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          marginBottom: '1.5rem',
        }}>
          <Link href="/" style={{ color: 'inherit' }}>Home</Link>
          <span>/</span>
          <Link href="/circulars" style={{ color: 'inherit' }}>Circulars</Link>
          <span>/</span>
          <Link href={`/circulars?category=${circular.category.slug}`} style={{ color: 'inherit' }}>
            {circular.category.name}
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--text-secondary)' }}>{circular.title}</span>
        </div>

        {/* Main Grid: Details on Left (2/3), Action Bar on Right (1/3) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 360px',
          gap: '2.5rem',
          alignItems: 'start',
        }} className="details-layout">
          {/* Main Details Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header Card */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem', alignItems: 'center' }}>
                <span className={`badge ${orgBadge.className}`}>
                  {circular.isGovernment && <ShieldCheck size={13} />} {orgBadge.label}
                </span>
                <span className="badge badge-neutral">
                  {circular.category.name}
                </span>
                <span className="badge badge-neutral">
                  Published: {formatDate(circular.publishedAt)}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                <Building2 size={18} color="#10B981" />
                <span style={{ fontSize: '1.05rem' }}>{circular.organization.name}</span>
                {circular.organization.verified && (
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
                    {circular.vacancies.toLocaleString()} Positions
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Application Deadline
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: deadlineInfo.isExpired ? '#F43F5E' : '#FBBF24', marginTop: '0.2rem' }}>
                    {formatDate(circular.applicationDeadline)}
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

                {circular.salaryRange && (
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                      Salary Scale / Pay Grade
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                      {circular.salaryRange}
                    </div>
                  </div>
                )}

                {circular.ageLimit && (
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                      Age Limit
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                      {circular.ageLimit}
                    </div>
                  </div>
                )}

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Job Location
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                    {circular.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Circular Details Content */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1rem', color: '#10B981' }}>
                Circular Overview & Scope
              </h2>
              <div style={{
                color: 'var(--text-secondary)',
                fontSize: '0.95rem',
                lineHeight: 1.8,
                whiteSpace: 'pre-line',
                marginBottom: '2rem',
              }}>
                {circular.description}
              </div>

              {circular.educationRequirements && (
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                    Educational & Academic Qualifications
                  </h3>
                  <div style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                  }}>
                    {circular.educationRequirements}
                  </div>
                </div>
              )}

              {circular.requirements && (
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                    Key Requirements & Eligibility
                  </h3>
                  <div style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    whiteSpace: 'pre-line',
                  }}>
                    {circular.requirements}
                  </div>
                </div>
              )}

              {circular.howToApply && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                    Step-by-Step Application Procedure
                  </h3>
                  <div style={{
                    background: 'rgba(16, 185, 129, 0.05)',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    whiteSpace: 'pre-line',
                  }}>
                    {circular.howToApply}
                  </div>
                </div>
              )}
            </div>

            {/* Official Notice Document Modal Section */}
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                    Official Circular Document & Scan
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    View the authentic official notice published by {circular.organization.name}.
                  </p>
                </div>
                <div style={{ width: '100%', maxWidth: '300px' }}>
                  <OfficialNoticeModal
                    circularTitle={circular.title}
                    organizationName={circular.organization.name}
                    officialNoticeUrl={circular.officialCircularUrl}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Action Sidebar */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'sticky', top: '5.5rem' }}>
            {/* Primary Action Card */}
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{
                textAlign: 'center',
                paddingBottom: '1.25rem',
                borderBottom: '1px solid var(--border-subtle)',
                marginBottom: '1.5rem',
              }}>
                <div style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: deadlineInfo.isExpired ? '#F43F5E' : '#10B981',
                  marginBottom: '0.35rem',
                }}>
                  {deadlineInfo.isExpired ? 'Application Closed' : 'Official Application Window'}
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {deadlineInfo.label}
                </div>
              </div>

              {/* Direct Official Link Button */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a
                  href={circular.applicationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', gap: '0.5rem', fontSize: '1rem' }}
                >
                  Apply on Official Portal <ExternalLink size={18} />
                </a>

                {/* Personal Application Diary Button */}
                <PersonalTrackerModal
                  circularId={circular.id}
                  circularTitle={circular.title}
                  applicationLink={circular.applicationLink}
                />

                {/* Bookmark Button Full */}
                <BookmarkButton circularId={circular.id} variant="full" />
              </div>

              {/* Advisory Disclaimer */}
              <div style={{
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '0.775rem',
                color: 'var(--text-muted)',
                lineHeight: 1.5,
                display: 'flex',
                gap: '0.5rem',
              }}>
                <AlertCircle size={16} color="#FBBF24" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  All forms and fees must be submitted directly through the official recruiting body’s portal. CareerPulse does not charge any application fees.
                </span>
              </div>
            </div>

            {/* Recruiter Details Card */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                About the Organization
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem' }}>
                {circular.organization.description || 'Official recruiting authority.'}
              </p>
              {circular.organization.website && (
                <a
                  href={circular.organization.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.85rem',
                    color: '#10B981',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  Visit Official Website <ExternalLink size={13} />
                </a>
              )}
            </div>
          </aside>
        </div>

        {/* Similar Circulars Recommendation */}
        {relatedCirculars.length > 0 && (
          <div style={{ marginTop: '5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '3rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Related {circular.category.name} Circulars
            </h3>
            <div className="grid-responsive">
              {relatedCirculars.map((circ) => (
                <CircularCard key={circ.id} circular={circ} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
