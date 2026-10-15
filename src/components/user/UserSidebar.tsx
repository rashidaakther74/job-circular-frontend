'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Bookmark,
  FileText,
  User,
  ChevronRight,
  Shield // পাসওয়ার্ড বা সিকিউরিটির জন্য আইকন
} from '@/components/common/Icons';

export default function UserSidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard Overview', href: '/user', icon: LayoutDashboard },
    { name: 'My Application Diary', href: '/user/applications', icon: FileText },
    { name: 'Saved Circulars', href: '/user/bookmarks', icon: Bookmark },
    { name: 'Candidate Profile', href: '/user/profile', icon: User },
    { name: 'Security & Password', href: '/user/security', icon: Shield },
  ];

  return (
    <aside style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-subtle)',
      padding: '1.25rem',
      height: 'fit-content',
      position: 'sticky',
      top: '6rem',
      boxShadow: '0 4px 20px rgba(15, 23, 42, 0.03)',
    }}>
      <div style={{
        fontSize: '0.74rem',
        fontWeight: 800,
        textTransform: 'uppercase',
        color: 'var(--text-secondary)',
        padding: '0.5rem 0.75rem',
        letterSpacing: '0.06em',
      }}>
        Candidate Navigation
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.5rem' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                fontSize: '0.88rem',
                fontWeight: isActive ? 700 : 600,
                color: isActive ? '#2563EB' : '#475569',
                background: isActive ? '#EFF6FF' : 'transparent',
                border: isActive ? '1px solid #DBEAFE' : '1px solid transparent',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              className="hover:text-blue-600 hover:bg-slate-50"
            >
              <Icon size={17} color={isActive ? '#2563EB' : 'currentColor'} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div style={{
        borderTop: '1px solid var(--border-subtle)',
        paddingTop: '1rem',
        marginTop: '1.5rem',
      }}>
        <Link
          href="/circulars"
          style={{
            width: '100%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
            padding: '0.65rem 1rem',
            fontSize: '0.84rem',
            fontWeight: 700,
            color: '#FFFFFF',
            background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
            border: 'none',
            textDecoration: 'none',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
          }}
          className="hover:opacity-95 transition-opacity"
        >
          <span>Browse New Circulars</span>
          <ChevronRight size={15} />
        </Link>
      </div>
    </aside>
  );
}