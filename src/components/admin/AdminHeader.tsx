'use client';

import Link from 'next/link';
import { Shield, LogOut, ExternalLink } from '@/components/common/Icons';
import { UserSession } from '@/lib/auth';
import { logoutAction } from '@/actions/authActions';

export default function AdminHeader({ currentUser }: { currentUser: UserSession }) {
  return (
    <header style={{
      height: '4.5rem',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--bg-card)',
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
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
            }}>
              <Shield size={18} />
            </div>
            <div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                CareerPulse
              </span>
              <span style={{ fontSize: '0.7rem', color: '#F59E0B', marginLeft: '0.4rem', fontWeight: 700 }}>
                ADMIN PORTAL
              </span>
            </div>
          </Link>

          <Link href="/circulars" className="btn btn-ghost btn-sm" id="admin-view-site">
            View Public Portal <ExternalLink size={13} />
          </Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {currentUser.name}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>
              {currentUser.role}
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
