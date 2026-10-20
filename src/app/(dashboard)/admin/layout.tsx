'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Users,
  FolderTree,
  MapPin,
  GraduationCap,
  Building2,
  ShieldCheck,
  LockKeyhole,
  ArrowLeft,
  LogOut,
} from 'lucide-react';
import { logoutAction } from '@/actions/authActions';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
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
    { label: 'Users', href: '/admin/users', icon: Users },
    { label: 'Categories', href: '/admin/categories', icon: FolderTree },
    { label: 'Locations', href: '/admin/locations', icon: MapPin },
    { label: 'Education Levels', href: '/admin/education-levels', icon: GraduationCap },
    { label: 'Organizations', href: '/admin/organizations', icon: Building2 },
    { label: 'Security & Privacy', href: '/admin/security', icon: LockKeyhole },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-subtle)', color: 'var(--text-primary)' }}>
      {/* সাইডবার */}
      <aside
        style={{
          width: '260px',
          background: '#0B1120',
          color: '#FFFFFF',
          padding: '1.75rem 1.25rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '4px 0 24px rgba(0, 0, 0, 0.15)',
          flexShrink: 0,
        }}
      >
        <div>
          {/* লোগো ও হেডার */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', padding: '0 0.5rem' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)',
              }}
            >
              <ShieldCheck size={20} />
            </div>
            <div>
              <span
                style={{
                  fontSize: '0.7rem',
                  color: '#60A5FA',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  display: 'block',
                }}
              >
                CareerPulse
              </span>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
                Admin Panel
              </h2>
            </div>
          </div>

          {/* নেভিগেশন মেনু */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.15s ease',
                    background: isActive ? '#1E293B' : 'transparent',
                    color: isActive ? '#38BDF8' : '#94A3B8',
                    borderLeft: isActive ? '3px solid #38BDF8' : '3px solid transparent',
                  }}
                >
                  <Icon size={18} style={{ color: isActive ? '#38BDF8' : '#64748B' }} />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* মেনুর সাথে সুন্দরভাবে সাজানো সাইন আউট বাটন */}
            <button
              type="button"
              onClick={handleLogout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: '#F87171',
                background: 'rgba(239, 68, 68, 0.08)',
                border: '1px solid rgba(239, 68, 68, 0.18)',
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
                marginTop: '0.5rem',
                transition: 'all 0.15s ease',
              }}
            >
              <LogOut size={18} color="#F87171" />
              <span>Sign Out</span>
            </button>
          </nav>
        </div>

        {/* বটম লিংক */}
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1.25rem' }}>
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              padding: '0.7rem 0.85rem',
              borderRadius: '8px',
              color: 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: 500,
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Website</span>
          </Link>
        </div>
      </aside>

      {/* কনটেন্ট এরিয়া */}
      <main style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>{children}</div>
      </main>
    </div>
  );
}