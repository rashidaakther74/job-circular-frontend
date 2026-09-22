'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BarChart3, 
  FileText, 
  PlusCircle, 
  Layers, 
  Building2 
} from '@/components/common/Icons';

export default function AdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Analytics & Overview', href: '/admin', icon: BarChart3 },
    { name: 'Manage Circulars', href: '/admin/circulars', icon: FileText },
    { name: 'Publish New Circular', href: '/admin/circulars/new', icon: PlusCircle },
    { name: 'Job Categories', href: '/admin/categories', icon: Layers },
    { name: 'Recruiting Organizations', href: '/admin/organizations', icon: Building2 },
  ];

  return (
    <aside className="glass-card" style={{ padding: '1.25rem', height: 'fit-content', position: 'sticky', top: '6rem' }}>
      <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', padding: '0.5rem 0.75rem', letterSpacing: '0.05em' }}>
        Publishing Management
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
                color: isActive ? '#F59E0B' : 'var(--text-secondary)',
                background: isActive ? 'rgba(245, 158, 11, 0.1)' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              className="admin-nav-item"
            >
              <Icon size={17} color={isActive ? '#F59E0B' : 'currentColor'} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', marginTop: '1.5rem' }}>
        <Link href="/admin/circulars/new" className="btn btn-primary btn-sm" style={{ width: '100%', gap: '0.4rem' }}>
          <PlusCircle size={15} /> Post New Circular
        </Link>
      </div>
    </aside>
  );
}
