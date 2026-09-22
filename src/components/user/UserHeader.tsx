'use client';

import Link from 'next/link';
import { Briefcase, LogOut, ExternalLink } from '@/components/common/Icons';
import { UserSession } from '@/lib/auth';
import { logoutAction } from '@/actions/authActions';

export default function UserHeader({ currentUser }: { currentUser: UserSession }) {
  return (
    <header style={{
      height: '4.5rem',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'rgba(11, 15, 25, 0.9)',
      backdropFilter: 'blur(16px)',
      position: 'sticky',
      top: 0,
      zIndex: 40,
    }}>
      <div className="container-wide" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none' }}>
            <div style={{
              width: '2.25rem',
              height: '2.25rem',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
            }}>
              <Briefcase size={18} />
            </div>
            <div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF' }}>
                CareerPulse
              </span>
              <span style={{ fontSize: '0.7rem', color: '#10B981', marginLeft: '0.4rem', fontWeight: 600 }}>
                Candidate Hub
              </span>
            </div>
          </Link>

          <Link href="/circulars" className="btn btn-ghost btn-sm" id="portal-link">
            Browse Public Portal <ExternalLink size={13} />
          </Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {currentUser.name}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {currentUser.email}
            </div>
          </div>

          <form action={logoutAction}>
            <button type="submit" className="btn btn-outline btn-sm" title="Sign Out">
              <LogOut size={15} />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
