import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Building2,
  Calendar,
  Users,
  ExternalLink,
  FileText,
  ShieldCheck,
  Clock,
  ChevronRight,
  Briefcase,
  CheckCircle2,
 
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import { getAccessToken } from '@/lib/auth';
import { formatDate, getDaysRemaining, getOrgTypeBadge } from '@/lib/utils';
import { Job } from '@/types';

import PersonalTrackerModal from '@/components/public/PersonalTrackerModal';
import OfficialNoticeModal from '@/components/public/OfficialNoticeModal';
import CircularCard from '@/components/public/CircularCard';
import BookmarkButton from '@/components/public/BookmarkButton';
import { HelpCircle } from 'lucide-react';

export const revalidate = 0;

export default async function CircularDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const token = await getAccessToken();

  let circular: any;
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
  const primaryLocation = circular.locations?.[0]?.name || 'Dhaka, Remote';
  const orgBadge = getOrgTypeBadge(circular.organization?.type || 'GOVERNMENT');
  const officialAttachment = circular.attachments?.find((a: any) => a.type === 'CIRCULAR') || circular.attachments?.[0];
  const officialNoticeUrl = officialAttachment?.url || circular.officialUrl || undefined;

  return (
    <>
      <style>{`
        /* রিচ টেক্সট কনটেন্ট ও টেবিলের জন্য পরিপাটি স্টাইলিং */
        .circular-html-content {
          color: #334155;
          font-size: 0.95rem;
          line-height: 1.7;
          word-break: break-word;
        }

        .circular-html-content h1,
        .circular-html-content h2,
        .circular-html-content h3,
        .circular-html-content h4 {
          color: #0F172A;
          font-weight: 800;
          margin-top: 1.25rem;
          margin-bottom: 0.5rem;
          line-height: 1.3;
        }

        .circular-html-content h1 { font-size: 1.35rem; }
        .circular-html-content h2 { font-size: 1.2rem; }
        .circular-html-content h3 { font-size: 1.05rem; }
        .circular-html-content h4 { font-size: 0.95rem; }

        .circular-html-content p {
          margin-bottom: 0.85rem;
        }

        .circular-html-content ul,
        .circular-html-content ol {
          margin: 0.75rem 0 1rem 1.4rem;
          padding: 0;
        }

        .circular-html-content ul { list-style-type: disc; }
        .circular-html-content ol { list-style-type: decimal; }

        .circular-html-content li {
          margin-bottom: 0.4rem;
        }

        .circular-html-content a {
          color: #2563EB;
          text-decoration: underline;
          font-weight: 600;
        }

        .circular-html-content blockquote {
          border-left: 3px solid #2563EB;
          background: #EFF6FF;
          padding: 0.65rem 1rem;
          margin: 1rem 0;
          border-radius: 0 6px 6px 0;
          color: #1E40AF;
        }

        /* সরকারি পে-স্কেল, গ্রেড ও কোটা টেবিল ফরম্যাটিং */
        .circular-html-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.25rem 0;
          font-size: 0.86rem;
          background-color: #FFFFFF;
          border: 1px solid #CBD5E1;
          display: block;
          overflow-x: auto;
          white-space: nowrap;
        }

        .circular-html-content th,
        .circular-html-content td {
          padding: 0.65rem 0.9rem;
          border: 1px solid #CBD5E1;
          text-align: left;
        }

        .circular-html-content th {
          background-color: #F1F5F9;
          font-weight: 700;
          color: #0F172A;
        }

        .circular-html-content tr:nth-child(even) {
          background-color: #F8FAFC;
        }
      `}</style>

      <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', width: '100%', boxSizing: 'border-box' }}>
        <main style={{ maxWidth: '1240px', margin: '0 auto', padding: '1.5rem 1rem 5rem 1rem' }}>

          {/* ব্রেডক্রাম্ব নেভিগেশন */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#64748B', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
            <Link href="/" style={{ color: '#64748B', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={14} color="#94A3B8" />
            <Link href="/circulars" style={{ color: '#64748B', textDecoration: 'none' }}>Circulars</Link>
            {primaryCategory && (
              <>
                <ChevronRight size={14} color="#94A3B8" />
                <Link href={`/circulars?category=${primaryCategory.slug}`} style={{ color: '#64748B', textDecoration: 'none' }}>
                  {primaryCategory.name}
                </Link>
              </>
            )}
            <ChevronRight size={14} color="#94A3B8" />
            <span style={{ color: '#1E293B', fontWeight: 600 }}>{circular.title}</span>
          </nav>

          {/* ২-কলাম রেসপনসিভ গ্রিড */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* বাম পাশের মূল ইনফরমেশন (৮ কলাম) */}
            <div className="lg:col-span-8 flex flex-col gap-6 w-full min-w-0">

              {/* হেডার সামারি কার্ড */}
              <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #E2E8F0', padding: '1.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                {/* ব্যাজসমূহ */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ backgroundColor: '#EEF2FF', color: '#4F46E5', padding: '0.3rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    {circular.organization?.verified && <ShieldCheck size={14} />} {orgBadge.label}
                  </span>

                  {circular.categories?.map((cat: any) => (
                    <span key={cat.id} style={{ backgroundColor: '#F1F5F9', color: '#475569', padding: '0.3rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600 }}>
                      {cat.name}
                    </span>
                  ))}

                  {circular.publishedAt && (
                    <span style={{ fontSize: '0.8rem', color: '#94A3B8', marginLeft: 'auto' }}>
                      Published: {formatDate(circular.publishedAt)}
                    </span>
                  )}
                </div>

                {/* প্রতিষ্ঠান */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <Building2 size={18} color="#2563EB" />
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: '#334155' }}>
                    {circular.organization?.name}
                  </span>
                </div>

                {/* টাইটেল */}
                <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.35, margin: '0 0 1.5rem 0' }}>
                  {circular.title}
                </h1>

                {/* ৪টি হাইলাইটস বক্স */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Vacancies</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#059669', marginTop: '0.2rem' }}>
                      {circular.vacancy ? `${circular.vacancy.toLocaleString()} Positions` : 'Multiple'}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Deadline</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 800, color: deadlineInfo.isExpired ? '#EF4444' : '#D97706', marginTop: '0.2rem' }}>
                      {formatDate(circular.deadline)}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>({deadlineInfo.label})</div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>App. Fee</div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginTop: '0.2rem' }}>
                      {circular.applicationFee || 'Free'}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Location</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A', marginTop: '0.2rem' }}>
                      {circular.locations?.map((l: any) => l.name).join(', ') || primaryLocation}
                    </div>
                  </div>
                </div>
              </div>

              {/* ডেসক্রিপশন ও ব্যাকএন্ডের ৫টি রিচ টেক্সট সেকশন */}
              <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #E2E8F0', padding: '1.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>

                {/* ১. ওভারভিউ ও ডেসক্রিপশন */}
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid #F1F5F9', paddingBottom: '0.75rem' }}>
                  <Briefcase size={20} color="#2563EB" /> Job Overview & Description
                </h2>
                <div
                  className="circular-html-content"
                  dangerouslySetInnerHTML={{ __html: circular.description || '' }}
                />

                {/* ২. দায়িত্ব ও কার্যাবলি (Responsibilities) */}
                {circular.responsibilities && (
                  <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.75rem' }}>
                      Key Responsibilities
                    </h3>
                    <div
                      className="circular-html-content"
                      dangerouslySetInnerHTML={{ __html: circular.responsibilities }}
                    />
                  </div>
                )}

                {/* ৩. প্রয়োজনীয় যোগ্যতা ও শর্তাবলি (Requirements) */}
                {circular.requirements && (
                  <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.75rem' }}>
                      Requirements & Qualifications
                    </h3>
                    <div
                      className="circular-html-content"
                      dangerouslySetInnerHTML={{ __html: circular.requirements }}
                    />
                  </div>
                )}

                {/* ৪. শিক্ষাগত ও শারীরিক যোগ্যতা (Eligibility) */}
                {circular.eligibility && (
                  <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={18} color="#059669" /> Eligibility & Criteria
                    </h3>
                    <div
                      className="circular-html-content"
                      dangerouslySetInnerHTML={{ __html: circular.eligibility }}
                    />
                  </div>
                )}

                {/* ৫. আবেদন নির্দেশিকা (Application Process) */}
                {circular.applicationProcess && (
                  <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <HelpCircle size={18} color="#2563EB" /> Application & Fee Payment Process
                    </h3>
                    <div
                      className="circular-html-content"
                      dangerouslySetInnerHTML={{ __html: circular.applicationProcess }}
                    />
                  </div>
                )}
              </div>

              {/* অফিসিয়াল ফাইল সেকশন */}
              {circular.attachments && circular.attachments.length > 0 && (
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #E2E8F0', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FileText size={18} color="#2563EB" /> Official Notice Files
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {circular.attachments.map((att: any) => (
                      <div
                        key={att.id}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 1rem', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <FileText size={16} color="#64748B" />
                          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1E293B' }}>{att.title}</span>
                        </div>
                        <a
                          href={att.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', textDecoration: 'none' }}
                        >
                          <ExternalLink size={13} /> View File
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ডান পাশের সাইডবার (৪ কলাম) */}
            <aside className="lg:col-span-4 flex flex-col gap-6 w-full">

              {/* অফিসিয়াল পোর্টাল গেটওয়ে কার্ড */}
              <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #E2E8F0', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                <div style={{ marginBottom: '1.25rem', borderBottom: '1px solid #F1F5F9', paddingBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.72rem', color: '#64748B', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.05em' }}>
                    Official Portal Gateway
                  </span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: '0.25rem 0 0 0' }}>
                    {circular.organization?.name}
                  </h3>
                </div>

                {/* বাটনসমূহ */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {(circular.applicationUrl || circular.officialUrl) && (
                    <a
                      href={(circular.applicationUrl || circular.officialUrl) ?? undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        width: '100%',
                        minHeight: '44px',
                        backgroundColor: '#2563EB',
                        color: '#FFFFFF',
                        padding: '0.65rem 1rem',
                        borderRadius: '8px',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        textDecoration: 'none',
                        boxSizing: 'border-box'
                      }}
                    >
                      <span>Apply on Official Website</span>
                      <ExternalLink size={15} />
                    </a>
                  )}

                  <div style={{ width: '100%' }}>
                    <PersonalTrackerModal
                      circularId={circular.id}
                      circularTitle={circular.title}
                      applicationLink={circular.applicationUrl || circular.officialUrl}
                    />
                  </div>

                  <div style={{ width: '100%' }}>
                    <OfficialNoticeModal
                      circularTitle={circular.title}
                      officialNoticeUrl={officialNoticeUrl}
                      organizationName={circular.organization?.name || 'Recruiting Body'}
                    />
                  </div>

                  <div style={{ width: '100%' }}>
                    <BookmarkButton
                      circularId={circular.id}
                      initialBookmarked={circular.isSaved}
                      variant="full"
                    />
                  </div>
                </div>

                {/* ডেডলাইন স্ট্যাটাস */}
                <div style={{
                  marginTop: '1.25rem',
                  padding: '0.75rem',
                  backgroundColor: deadlineInfo.isExpired ? '#FEF2F2' : '#FFFBEB',
                  border: `1px solid ${deadlineInfo.isExpired ? '#FCA5A5' : '#FCD34D'}`,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: deadlineInfo.isExpired ? '#B91C1C' : '#B45309',
                  fontSize: '0.8rem',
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

              {/* প্রতিষ্ঠান পরিচিতি কার্ড */}
              {circular.organization && (
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #E2E8F0', padding: '1.25rem', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{ width: '2.75rem', height: '2.75rem', borderRadius: '8px', backgroundColor: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>
                        {circular.organization.name}
                      </h4>
                      <span style={{ fontSize: '0.72rem', color: '#64748B' }}>
                        Official Recruiting Body
                      </span>
                    </div>
                  </div>

                  {circular.organization.description && (
                    <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5, margin: '0 0 1rem 0' }}>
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
                        gap: '0.35rem',
                        width: '100%',
                        backgroundColor: '#F8FAFC',
                        border: '1px solid #CBD5E1',
                        padding: '0.55rem',
                        borderRadius: '8px',
                        fontSize: '0.8rem',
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

          {/* সংশ্লিষ্ট সার্কুলার */}
          {relatedCirculars.length > 0 && (
            <div style={{ marginTop: '3.5rem', borderTop: '1px solid #E2E8F0', paddingTop: '2rem' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.25rem' }}>
                Similar & Related Circulars
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
                {relatedCirculars.slice(0, 3).map((rel) => (
                  <CircularCard key={rel.id} circular={rel} />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}