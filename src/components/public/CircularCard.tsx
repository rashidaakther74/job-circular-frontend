'use client';

import Link from 'next/link';
import { 
  Building, 
  MapPin, 
  Calendar, 
  Users, 
  ArrowUpRight, 
  ShieldCheck, 
  ExternalLink,
  Coins,
  GraduationCap
} from '@/components/common/Icons';
import { Job } from '@/types';
import { getDaysRemaining, getOrgTypeBadge } from '@/lib/utils';
import BookmarkButton from './BookmarkButton';

export default function CircularCard({
  circular,
  isBookmarked,
}: {
  circular: Job;
  isBookmarked?: boolean;
}) {
  const deadlineInfo = getDaysRemaining(circular.deadline);
  const primaryCategory = circular.categories?.[0]?.name || 'General';
  const primaryLocation = circular.locations?.[0]?.name || 'Bangladesh';
  const primaryEducation = circular.educationLevels?.[0]?.name;
  const isGovt = circular.categories?.some((c) => c.slug.toLowerCase().includes('govt') || c.slug.toLowerCase().includes('government')) ||
    circular.organization?.type === 'GOVERNMENT' ||
    circular.organization?.name?.toLowerCase().includes('bangladesh') ||
    circular.organization?.name?.toLowerCase().includes('bpsc');

  const orgBadge = getOrgTypeBadge(circular.organization?.type || (isGovt ? 'GOVERNMENT' : 'PRIVATE'));
  const bookmarked = isBookmarked !== undefined ? isBookmarked : !!circular.isSaved;

  return (
    <div className="glass-card-interactive circular-card" style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '1.5rem',
      position: 'relative',
      height: '100%',
      background: 'var(--bg-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-md)',
    }}>
      {/* Top Meta Bar */}
      <div>
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '0.75rem',
          marginBottom: '1rem',
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span className={`badge circular-card__badge ${orgBadge.className}`}>
              {isGovt && <ShieldCheck size={12} />} {orgBadge.label}
            </span>
            <span className="badge circular-card__badge badge-neutral" style={{ fontSize: '0.75rem' }}>
              {primaryCategory}
            </span>
            {circular.featured && (
              <span className="badge circular-card__badge badge-featured" style={{ fontSize: '0.75rem' }}>
                Featured
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookmarkButton circularId={circular.id} initialBookmarked={bookmarked} />
          </div>
        </div>

        {/* Organization Name & Verified status */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          fontWeight: 600,
          marginBottom: '0.4rem',
        }}>
          <Building size={14} style={{ color: 'var(--text-muted)' }} />
          <span>{circular.organization?.name || 'Recruiting Authority'}</span>
          {circular.organization?.verified && (
            <span title="Verified Recruiter / Official Body">
              <ShieldCheck size={14} color="#10B981" />
            </span>
          )}
        </div>

        {/* Circular Title */}
        <h3 style={{
          fontSize: '1.15rem',
          fontWeight: 700,
          lineHeight: 1.4,
          marginBottom: '1rem',
          color: 'var(--text-primary)',
        }}>
          <Link
            href={`/circulars/${circular.slug}`}
            style={{ color: 'inherit', textDecoration: 'none' }}
          >
            {circular.title}
          </Link>
        </h3>

        {/* Key Highlights Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '0.65rem',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border-subtle)',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.25rem',
          fontSize: '0.825rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
            <Users size={14} color="#10B981" />
            <span>
              <strong>{circular.vacancy ? circular.vacancy.toLocaleString() : '1+'}</strong> Vacanc{circular.vacancy && circular.vacancy > 1 ? 'ies' : 'y'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
            <MapPin size={14} color="#6366F1" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {primaryLocation}
            </span>
          </div>

          {circular.salary && (
            <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
              <Coins size={14} color="#F59E0B" />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {circular.salary}
              </span>
            </div>
          )}

          {primaryEducation && !circular.salary && (
            <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
              <GraduationCap size={14} color="#818CF8" />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {primaryEducation}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Footer Action Bar */}
      <div style={{
        borderTop: '1px solid var(--border-subtle)',
        paddingTop: '1rem',
        marginTop: '0.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
      }}>
        {/* Deadline Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
          <Calendar size={14} color={deadlineInfo.isExpired ? '#F43F5E' : '#10B981'} />
          <span style={{
            fontWeight: 600,
            color: deadlineInfo.isExpired
              ? 'var(--deadline-danger)'
              : deadlineInfo.days <= 3
              ? 'var(--deadline-warning)'
              : 'var(--text-secondary)',
          }}>
            {deadlineInfo.label}
          </span>
        </div>

        {/* Action Link */}
        <Link
          href={`/circulars/${circular.slug}`}
          className="btn btn-outline btn-sm"
          style={{ gap: '0.25rem', padding: '0.4rem 0.75rem' }}
        >
          <span>View Notice</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
