'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Bookmark,
  FileText,
  User,
  ChevronRight,
  Shield,
} from '@/components/common/Icons';
import { LogOut, SlidersHorizontal } from 'lucide-react';
import { logoutAction } from '@/actions/authActions';

export default function UserSidebar() {
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      await logoutAction();
    } catch {
    } finally {
      window.location.href = '/login';
    }
  };

  const navItems = [
    { name: 'Dashboard Overview', href: '/user', icon: LayoutDashboard },
    { name: 'My Application Diary', href: '/user/applications', icon: FileText },
    { name: 'Saved Circulars', href: '/user/bookmarks', icon: Bookmark },
    { name: 'Job Preferences', href: '/user/preferences', icon: SlidersHorizontal },
    { name: 'Candidate Profile', href: '/user/profile', icon: User },
    { name: 'Security & Password', href: '/user/security', icon: Shield },
  ];

  return (
    <aside
      style={{
        background: 'var(--bg-card, #FFFFFF)',
        border: '1px solid var(--border-subtle, #E2E8F0)',
        borderRadius: '12px',
        padding: '1.25rem',
        position: 'sticky',
        top: '5.5rem', // হেডার থেকে সঠিক দূরত্বে স্ক্রিনে আটকে থাকবে
        alignSelf: 'start',
        height: 'fit-content',
        boxShadow: '0 2px 12px rgba(15, 23, 42, 0.03)',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <div
        style={{
          fontSize: '0.72rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          color: 'var(--text-secondary, #64748B)',
          padding: '0.25rem 0.75rem',
          letterSpacing: '0.06em',
        }}
      >
        Candidate Navigation
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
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
                borderRadius: '8px',
                textDecoration: 'none',
                transition: 'all 0.15s ease',
              }}
              className="hover:text-blue-600 hover:bg-slate-50"
            >
              <Icon size={17} color={isActive ? '#2563EB' : 'currentColor'} />
              <span>{item.name}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            fontSize: '0.88rem',
            fontWeight: 600,
            color: '#DC2626',
            background: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: '8px',
            cursor: 'pointer',
            textAlign: 'left',
            width: '100%',
            marginTop: '0.5rem',
            transition: 'all 0.15s ease',
          }}
          className="hover:bg-red-100"
        >
          <LogOut size={17} color="#DC2626" />
          <span>Sign Out</span>
        </button>
      </nav>

      <div
        style={{
          borderTop: '1px solid var(--border-subtle, #E2E8F0)',
          paddingTop: '1rem',
          marginTop: '0.5rem',
        }}
      >
        <Link
          href="/circulars"
          style={{
            width: '100%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
            padding: '0.7rem 1rem',
            fontSize: '0.84rem',
            fontWeight: 700,
            color: '#FFFFFF',
            background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
            borderRadius: '8px',
            border: 'none',
            textDecoration: 'none',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
            boxSizing: 'border-box',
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