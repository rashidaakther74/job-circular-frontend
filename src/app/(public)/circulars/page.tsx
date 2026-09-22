import Link from 'next/link';
import { 
  Search, 
  Filter, 
  Layers, 
  Building2, 
  ShieldCheck, 
  Flame, 
  Check, 
  ArrowUpDown, 
  RefreshCw 
} from '@/components/common/Icons';
import { getAllCirculars, INITIAL_CATEGORIES } from '@/lib/data-store';
import CircularCard from '@/components/public/CircularCard';

export default async function CircularsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const query = typeof params.q === 'string' ? params.q : undefined;
  const category = typeof params.category === 'string' ? params.category : undefined;
  const orgType = typeof params.orgType === 'string' ? params.orgType : undefined;
  const isGovernment = params.isGovernment === 'true';
  const sort = typeof params.sort === 'string' ? params.sort : 'newest';

  let circulars = await getAllCirculars({
    query,
    category,
    orgType,
    isGovernment: isGovernment ? true : undefined,
  });

  // Sorting
  if (sort === 'deadline') {
    circulars = [...circulars].sort(
      (a, b) => new Date(a.applicationDeadline).getTime() - new Date(b.applicationDeadline).getTime()
    );
  } else if (sort === 'vacancies') {
    circulars = [...circulars].sort((a, b) => b.vacancies - a.vacancies);
  } else {
    // Default newest
    circulars = [...circulars].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }

  const orgTypes = [
    { value: '', label: 'All Sectors' },
    { value: 'GOVERNMENT', label: 'Government & Ministry' },
    { value: 'BANK', label: 'Banking Sector' },
    { value: 'PRIVATE', label: 'Private & Corporate' },
    { value: 'NGO', label: 'NGO & Development' },
  ];

  return (
    <div style={{ padding: '3rem 0 5rem 0' }}>
      <div className="container">
        {/* Header Title Bar */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '1.5rem',
        }}>
          <div>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.4rem' }}>
              All Job Circulars & Notices
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Showing {circulars.length} verified recruitment notice{circulars.length === 1 ? '' : 's'}
              {query && ` matching "${query}"`}
              {category && ` in ${category}`}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link href="/circulars" className="btn btn-outline btn-sm">
              <RefreshCw size={14} /> Reset Filters
            </Link>
          </div>
        </div>

        {/* Main Content Layout with Filter Sidebar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(260px, 280px) 1fr',
          gap: '2rem',
          alignItems: 'start',
        }} className="circulars-layout">
          {/* Filter Sidebar */}
          <aside className="glass-card" style={{ padding: '1.5rem', position: 'sticky', top: '5.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: 700,
              fontSize: '1rem',
              marginBottom: '1.25rem',
              color: '#10B981',
            }}>
              <Filter size={18} /> Filter Circulars
            </div>

            <form method="GET" action="/circulars">
              {/* Keyword Search */}
              <div className="form-group">
                <label className="form-label">Search Keyword</label>
                <input
                  type="text"
                  name="q"
                  defaultValue={query || ''}
                  placeholder="e.g., BCS, Officer..."
                  className="form-input"
                  style={{ fontSize: '0.875rem' }}
                />
              </div>

              {/* Sector / Org Type */}
              <div className="form-group">
                <label className="form-label">Sector / Authority</label>
                <select
                  name="orgType"
                  defaultValue={orgType || ''}
                  className="form-select"
                  style={{ fontSize: '0.875rem' }}
                >
                  {orgTypes.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div className="form-group">
                <label className="form-label">Job Category</label>
                <select
                  name="category"
                  defaultValue={category || ''}
                  className="form-select"
                  style={{ fontSize: '0.875rem' }}
                >
                  <option value="">All Categories</option>
                  {INITIAL_CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Government Only checkbox */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                margin: '1.25rem 0',
                fontSize: '0.875rem',
              }}>
                <input
                  type="checkbox"
                  id="isGovernment"
                  name="isGovernment"
                  value="true"
                  defaultChecked={isGovernment}
                  style={{ accentColor: '#10B981', width: '16px', height: '16px' }}
                />
                <label htmlFor="isGovernment" style={{ cursor: 'pointer', fontWeight: 600 }}>
                  Government Circulars Only
                </label>
              </div>

              {/* Sorting */}
              <div className="form-group">
                <label className="form-label">Sort Order</label>
                <select
                  name="sort"
                  defaultValue={sort}
                  className="form-select"
                  style={{ fontSize: '0.875rem' }}
                >
                  <option value="newest">Newest Published</option>
                  <option value="deadline">Closing Soonest</option>
                  <option value="vacancies">Highest Vacancies</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                Apply Filters
              </button>
            </form>
          </aside>

          {/* Circulars List Grid */}
          <section>
            {circulars.length === 0 ? (
              <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                <Search size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem auto' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  No Circulars Found
                </h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 1.5rem auto' }}>
                  No circulars matched your current filter criteria. Try clearing search filters or checking other categories.
                </p>
                <Link href="/circulars" className="btn btn-primary">
                  View All Circulars
                </Link>
              </div>
            ) : (
              <div className="grid-responsive">
                {circulars.map((circ) => (
                  <CircularCard key={circ.id} circular={circ} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
