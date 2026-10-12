'use client';

import Link from 'next/link';
import { Flame } from '@/components/common/Icons';

export default function UrgentTicker() {
  const alerts = [
    { text: '⚠️ 47th BCS Preliminary Examination Circular: 3,460 Vacancies — Application Window Active', href: '/circulars/47th-bcs-circular-2026' },
    { text: '🔥 Bangladesh Bank Assistant Director (General): 120 Posts — Closing Soon!', href: '/circulars/assistant-director-general-bangladesh-bank-2026' },
    { text: '💻 Senior Full Stack Software Engineer — Brain Station 23 High Priority Hiring', href: '/circulars/senior-full-stack-engineer-brain-station-23' },
    { text: '🏛️ BRAC Bangladesh Project Coordinator & Field Operations Positions Live', href: '/circulars/project-coordinator-brac-bangladesh' },
    { text: '💊 Square Pharmaceuticals Ltd. Medical Promotion Officer (MPO) Nationwide Circular', href: '/circulars/medical-promotion-officer-square-pharma' },
  ];

  return (
    <>
      <style>{`
        @keyframes urgentMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .urgent-marquee-track {
          display: inline-flex;
          white-space: nowrap;
          animation: urgentMarquee 32s linear infinite;
          will-change: transform;
        }
        .urgent-marquee-container:hover .urgent-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      <div
        className="urgent-marquee-container"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#0B132B',
          borderBottom: 'none',
          height: '2.5rem',
          display: 'flex',
          alignItems: 'center',
          width: '100%',
          margin: 0,
          padding: 0,
        }}
      >
        {/* বাম পাশের ফিক্সড লেবেল */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            zIndex: 10,
            background: '#0B132B',
            paddingLeft: '1rem',
            paddingRight: '1rem',
            boxShadow: '12px 0 16px -2px #0B132B',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#10B981',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              background: 'rgba(16, 185, 129, 0.1)',
              padding: '0.2rem 0.6rem',
              borderRadius: '999px',
              border: '1px solid rgba(16, 185, 129, 0.25)',
            }}
          >
            <Flame size={13} /> Urgent Notices
          </span>
        </div>

        {/* স্বয়ংক্রিয় স্ক্রলিং কনটেন্ট */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            overflow: 'hidden',
            width: '100%',
            maskImage: 'linear-gradient(to right, transparent, black 2%, black 98%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 2%, black 98%, transparent)',
          }}
        >
          <div className="urgent-marquee-track">
            {alerts.concat(alerts).map((alert, idx) => (
              <Link
                key={idx}
                href={alert.href}
                style={{
                  color: '#CBD5E1',
                  fontSize: '0.825rem',
                  fontWeight: 500,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  textDecoration: 'none',
                  marginRight: '2rem',
                }}
              >
                <span>{alert.text}</span>
                <span style={{ color: '#10B981', opacity: 0.6 }}>•</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}