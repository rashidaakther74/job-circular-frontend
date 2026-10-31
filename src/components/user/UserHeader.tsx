'use client';

import Link from 'next/link';
import { Briefcase, LogOut, ExternalLink } from '@/components/common/Icons';
import { UserSession } from '@/lib/auth';
import { logoutAction } from '@/actions/authActions';
import NotificationBell from '@/components/user/NotificationBell';

export default function UserHeader({ currentUser }: { currentUser: UserSession }) {
  return (
    <>
      <style jsx global>{`
        /* রেসপনসিভ হেডার ক্লাস */
        .user-header-portal-link {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          color: #64748B;
          text-decoration: none;
          font-size: 0.82rem;
          font-weight: 600;
          padding: 0.4rem 0.75rem;
          border-radius: 6px;
          border: 1px solid #E2E8F0;
          background: #FFFFFF;
          transition: all 0.15s ease;
        }

        .user-header-portal-link:hover {
          color: #2563EB;
          border-color: #DBEAFE;
          background: #EFF6FF;
        }

        .user-info-text {
          display: flex;
          flex-direction: column;
          text-align: right;
          min-width: 0;
        }

        .user-badge-tag {
          font-size: 0.7rem;
          color: #2563EB;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        /* ছোট স্ক্রিন ও মোবাইলের জন্য অপ্টিমাইজেশন (≤ 768px) */
        @media (max-width: 768px) {
          .user-header-portal-link {
            display: none !important;
          }
          .user-badge-tag {
            display: none !important;
          }
          .user-info-email {
            display: none !important;
          }
        }

        /* অতি ক্ষুদ্র স্ক্রিন (≤ 480px) */
        @media (max-width: 480px) {
          .user-info-text {
            display: none !important;
          }
        }
      `}</style>

      <header
        style={{
          borderBottom: '1px solid #E2E8F0',
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(16px)',
          position: 'sticky',
          top: 0,
          zIndex: 40,
          width: '100%',
          maxWidth: '100vw',
          overflowX: 'clip',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '4rem',
            padding: '0.65rem 1rem',
            maxWidth: '1240px',
            margin: '0 auto',
            width: '100%',
            boxSizing: 'border-box',
            gap: '0.75rem',
          }}
        >
          {/* Left Side: Brand Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: 0, flexShrink: 0 }}>
            <Link
              href="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                textDecoration: 'none',
              }}
            >
              <div
                style={{
                  width: '2.25rem',
                  height: '2.25rem',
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
                <Briefcase size={16} />
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                <span
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    color: '#0F172A',
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                  }}
                >
                  CareerPulse
                </span>
                <span className="user-badge-tag">
                  Candidate Hub
                </span>
              </div>
            </Link>

            <Link
              href="/circulars"
              className="user-header-portal-link"
            >
              <span>Browse Public Portal</span>
              <ExternalLink size={12} />
            </Link>
          </div>

          {/* Right Side: Notification Bell, Profile/Email & Logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
            {/* Notification Bell */}
            <NotificationBell token={currentUser?.accessToken || ''} />

            {/* User Name & Email (মোবাইলে বড় ইমেইল হাইড থাকবে) */}
            <div className="user-info-text">
              <span
                style={{
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: '#0F172A',
                  lineHeight: 1.2,
                  whiteSpace: 'nowrap',
                  maxWidth: '130px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {currentUser?.name || 'Candidate'}
              </span>
              <span
                className="user-info-email"
                style={{
                  fontSize: '0.72rem',
                  color: '#64748B',
                  marginTop: '0.1rem',
                  whiteSpace: 'nowrap',
                  maxWidth: '140px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {currentUser?.email}
              </span>
            </div>

            {/* Sign Out Button */}
            <form action={logoutAction} style={{ display: 'flex', alignItems: 'center', margin: 0 }}>
              <button
                type="submit"
                title="Sign Out"
                style={{
                  border: '1px solid #E2E8F0',
                  color: '#DC2626',
                  backgroundColor: '#FEF2F2',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  flexShrink: 0,
                  padding: 0,
                }}
              >
                <LogOut size={15} />
              </button>
            </form>
          </div>
        </div>
      </header>
    </>
  );
}