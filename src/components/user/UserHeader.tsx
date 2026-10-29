'use client';

import Link from 'next/link';
import { Briefcase, LogOut, ExternalLink } from '@/components/common/Icons';
import { UserSession } from '@/lib/auth';
import { logoutAction } from '@/actions/authActions';
import NotificationBell from '@/components/user/NotificationBell';

export default function UserHeader({ currentUser }: { currentUser: UserSession }) {
  return (
    <header
      style={{
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(16px)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div
        className="container-wide"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '4.5rem',
          padding: '0.85rem 1.5rem',
          boxSizing: 'border-box',
          width: '100%',
        }}
      >
        {/* Left Side: Brand Logo & Public Portal Switch */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                width: '2.4rem',
                height: '2.4rem',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)',
                flexShrink: 0,
              }}
            >
              <Briefcase size={18} />
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                }}
              >
                CareerPulse
              </span>
              <span
                style={{
                  fontSize: '0.7rem',
                  color: '#2563EB',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                Candidate Hub
              </span>
            </div>
          </Link>

          <Link
            href="/circulars"
            className="btn btn-ghost btn-sm"
            id="portal-link"
            style={{
              color: 'var(--text-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            Browse Public Portal <ExternalLink size={13} />
          </Link>
        </div>

        {/* Right Side: Notification Bell, User Name, Email & Logout Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
          {/* Notification Bell Component */}
          <NotificationBell token={currentUser?.accessToken || ''} />

          <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                fontSize: '0.9rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                lineHeight: 1.2,
              }}
            >
              {currentUser.name}
            </div>
            <div
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                marginTop: '0.15rem',
              }}
            >
              {currentUser.email}
            </div>
          </div>

          <form action={logoutAction} style={{ display: 'flex', alignItems: 'center' }}>
            <button
              type="submit"
              className="btn btn-outline btn-sm"
              title="Sign Out"
              style={{
                borderColor: '#E2E8F0',
                color: 'var(--text-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.45rem',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              <LogOut size={15} />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}