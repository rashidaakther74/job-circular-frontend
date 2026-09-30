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
    <div className="marquee-wrapper">
      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: 'auto' }}>
        <span style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '0.35rem', 
          color: '#10B981', 
          fontSize: '0.8rem', 
          fontWeight: 700, 
          textTransform: 'uppercase', 
          letterSpacing: '0.05em',
          flexShrink: 0
        }}>
          <Flame size={15} className="animate-pulse" /> URGENT NOTICES
        </span>
      </div>
      <div className="marquee-content">
        {alerts.concat(alerts).map((alert, idx) => (
          <Link
            key={idx}
            href={alert.href}
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              fontWeight: 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              textDecoration: 'none',
            }}
          >
            <span>{alert.text}</span>
            <span style={{ color: 'var(--primary)', opacity: 0.5 }}>•</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
