'use client';

import Link from 'next/link';
import { Flame, Clock, Bell, Sparkles } from '@/components/common/Icons';

export default function UrgentTicker() {
  const alerts = [
    { text: '⚠️ 47th BCS Preliminary Examination Circular: 3,460 Vacancies — Application Deadline in 18 Days!', href: '/circulars/47th-bcs-circular-2026' },
    { text: '🔥 Combined 8 Govt Banks Officer (General/Cash): 2,450 Vacancies — Closing in 4 Days!', href: '/circulars/combined-8-banks-officer-cash-circular-2026' },
    { text: '🏛️ Roads and Highways Dept (RHD) Assistant Engineer (Civil/Mech) Circular Live', href: '/circulars/rhd-assistant-engineer-civil-mechanical-circular' },
    { text: '⚡ Bangladesh Bank Assistant Director (General & IT) — Online Application Closing Soon', href: '/circulars/bangladesh-bank-assistant-director-ad-2026' },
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
