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
import { CircularData } from '@/lib/data-store';
import { getDaysRemaining, getOrgTypeBadge } from '@/lib/utils';
import BookmarkButton from './BookmarkButton';

export default function CircularCard({
  circular,
  isBookmarked = false,
}: {
  circular: CircularData;
  isBookmarked?: boolean;
}) {
  const deadlineInfo = getDaysRemaining(circular.applicationDeadline);
  const orgBadge = getOrgTypeBadge(circular.organization.type);

  return (
    <div className="glass-card-interactive" style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '1.5rem',
      position: 'relative',
      height: '100%',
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
            <span className={`badge ${orgBadge.className}`}>
              {circular.isGovernment && <ShieldCheck size={12} />} {orgBadge.label}
            </span>
            <span className="badge badge-neutral" style={{ fontSize: '0.75rem' }}>
              {circular.category.name}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookmarkButton circularId={circular.id} initialBookmarked={isBookmarked} />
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
          <span>{circular.organization.name}</span>
          {circular.organization.verified && (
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
          background: 'rgba(0, 0, 0, 0.25)',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.25rem',
          fontSize: '0.825rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
            <Users size={14} color="#10B981" />
            <span>
              <strong>{circular.vacancies.toLocaleString()}</strong> Vacanc{circular.vacancies > 1 ? 'ies' : 'y'}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
            <MapPin size={14} color="#6366F1" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {circular.location.split(',')[0]}
            </span>
          </div>
          {circular.salaryRange && (
            <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
              <Coins size={14} color="#F59E0B" />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {circular.salaryRange}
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
              ? '#F43F5E'
              : deadlineInfo.days <= 3
              ? '#FBBF24'
              : 'var(--text-secondary)',
          }}>
            {deadlineInfo.label}
          </span>
        </div>

        {/* View Details / Action Link */}
        <Link
          href={`/circulars/${circular.slug}`}
          className="btn btn-ghost btn-sm"
          style={{
            gap: '0.25rem',
            color: '#10B981',
            fontWeight: 700,
            padding: '0.35rem 0.65rem',
          }}
        >
          View Circular <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  );
}
