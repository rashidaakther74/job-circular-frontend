import Link from 'next/link';
import { Briefcase, ArrowRight, Layers, Sparkles } from '@/components/common/Icons';
import { INITIAL_CATEGORIES, getAllCirculars } from '@/lib/data-store';

export default async function CategoriesPage() {
  const circulars = await getAllCirculars();

  return (
    <div style={{ padding: '3.5rem 0 5rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3.5rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: '#10B981',
            fontSize: '0.8rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '0.5rem',
          }}>
            <Layers size={16} /> Job Categories & Sectors
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            Explore Circulars by Department & Category
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Browse current recruitment notices categorized by government ministries, autonomous commissions, banking institutions, and private tech companies.
          </p>
        </div>

        <div className="grid-responsive">
          {INITIAL_CATEGORIES.map((cat) => {
            const count = circulars.filter((c) => c.category.slug === cat.slug).length;
            const vacancies = circulars
              .filter((c) => c.category.slug === cat.slug)
              .reduce((sum, c) => sum + c.vacancies, 0);

            return (
              <Link
                key={cat.slug}
                href={`/circulars?category=${cat.slug}`}
                className="glass-card-interactive"
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                }}
              >
                <div>
                  <div style={{
                    width: '3.5rem',
                    height: '3.5rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(16, 185, 129, 0.12)',
                    color: '#10B981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem',
                    border: '1px solid rgba(16, 185, 129, 0.25)',
                  }}>
                    <Briefcase size={26} />
                  </div>

                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                    {cat.name}
                  </h2>

                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {cat.description}
                  </p>
                </div>

                <div style={{
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <div style={{ fontSize: '0.85rem' }}>
                    <span style={{ color: '#10B981', fontWeight: 700 }}>{count} Circular{count === 1 ? '' : 's'}</span>
                    <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>({vacancies.toLocaleString()} posts)</span>
                  </div>

                  <span style={{ color: '#10B981', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', fontWeight: 600 }}>
                    Browse <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
