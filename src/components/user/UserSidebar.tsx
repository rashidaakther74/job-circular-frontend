'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Bookmark, 
  FileText, 
  User, 
  ChevronRight 
} from '@/components/common/Icons';

export default function UserSidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard Overview', href: '/user', icon: LayoutDashboard },
    { name: 'My Application Diary', href: '/user/applications', icon: FileText },
    { name: 'Saved Circulars', href: '/user/bookmarks', icon: Bookmark },
    { name: 'Candidate Profile', href: '/user/profile', icon: User },
  ];

  return (
    <aside className="glass-card" style={{ padding: '1.25rem', height: 'fit-content', position: 'sticky', top: '6rem' }}>
      <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', padding: '0.5rem 0.75rem', letterSpacing: '0.05em' }}>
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
                borderRadius: 'var(--radius-md)',
                fontSize: '0.9rem',
                fontWeight: isActive ? 700 : 600,
                color: isActive ? '#10B981' : 'var(--text-secondary)',
                background: isActive ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              className="nav-link-item"
            >
              <Icon size={17} color={isActive ? '#10B981' : 'currentColor'} />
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
          className="btn btn-primary btn-sm"
          style={{ width: '100%', gap: '0.4rem' }}
        >
          Browse New Circulars <ChevronRight size={15} />
        </Link>
      </div>
    </aside>
  );
}
