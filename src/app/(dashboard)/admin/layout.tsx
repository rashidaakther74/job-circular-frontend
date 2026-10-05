import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F8FAFC' }}>
      {/* বাম পাশের সাইডবার */}
      <aside style={{
        width: '260px',
        background: '#0F172A',
        color: '#FFFFFF',
        padding: '2rem 1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      }}>
        <div>
          <div style={{ fontSize: '0.75rem', color: '#60A5FA', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            CareerPulse
          </div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0.25rem 0 0 0' }}>
            Admin Panel
          </h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Link
            href="/admin/categories"
            style={{ padding: '0.75rem 1rem', color: '#E2E8F0', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 600, background: '#1E293B' }}
          >
            📂 Categories
          </Link>
          <Link
            href="/admin/locations"
            style={{ padding: '0.75rem 1rem', color: '#94A3B8', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 600 }}
          >
            📍 Locations
          </Link>
          <Link
            href="/admin/education-levels"
            style={{ padding: '0.75rem 1rem', color: '#94A3B8', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 600 }}
          >
            🎓 Education Levels
          </Link>
          <Link
            href="/admin/organizations"
            style={{ padding: '0.75rem 1rem', color: '#94A3B8', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 600 }}
          >
            🏢 Organizations
          </Link>
          <div style={{ borderTop: '1px solid #334155', margin: '1rem 0' }} />
          <Link
            href="/"
            style={{ padding: '0.75rem 1rem', color: '#94A3B8', textDecoration: 'none', fontSize: '0.85rem' }}
          >
            ⬅ Back to Website
          </Link>
        </nav>
      </aside>

      {/* ডান পাশের কনটেন্ট এরিয়া */}
      <main style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  );
}