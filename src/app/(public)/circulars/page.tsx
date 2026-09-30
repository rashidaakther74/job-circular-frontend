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
  RefreshCw,
  MapPin,
  GraduationCap
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import CircularCard from '@/components/public/CircularCard';

export const revalidate = 0;

export default async function CircularsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const search = typeof params.q === 'string' ? params.q : typeof params.search === 'string' ? params.search : undefined;
  const category = typeof params.category === 'string' ? params.category : undefined;
  const organization = typeof params.organization === 'string' ? params.organization : undefined;
  const location = typeof params.location === 'string' ? params.location : undefined;
  const education = typeof params.education === 'string' ? params.education : undefined;
  const featured = params.featured === 'true';
  const sort = typeof params.sort === 'string' ? (params.sort as any) : 'newest';

  const [jobsRes, categoriesRes, locationsRes, educationsRes] = await Promise.all([
    apiClient.getJobs({
      search,
      category,
      organization,
      location,
      education,
      featured: featured ? true : undefined,
      sort,
      limit: 50,
    }).catch(() => ({ data: [], pagination: { total: 0 } })),
    apiClient.getCategories().catch(() => ({ data: [] })),
    apiClient.getLocations().catch(() => ({ data: [] })),
    apiClient.getEducationLevels().catch(() => ({ data: [] })),
  ]);

  const circulars = jobsRes.data || [];
  const categories = categoriesRes.data || [];
  const locations = locationsRes.data || [];
  const educations = educationsRes.data || [];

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
              {search && ` matching "${search}"`}
              {category && ` in category "${category}"`}
              {location && ` in "${location}"`}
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
                  defaultValue={search || ''}
                  placeholder="e.g., BCS, Officer, Engineer..."
                  className="form-input"
                  style={{ fontSize: '0.875rem' }}
                />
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
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div className="form-group">
                <label className="form-label">Location / District</label>
                <select
                  name="location"
                  defaultValue={location || ''}
                  className="form-select"
                  style={{ fontSize: '0.875rem' }}
                >
                  <option value="">All Locations</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.slug}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Education Level */}
              <div className="form-group">
                <label className="form-label">Minimum Education</label>
                <select
                  name="education"
                  defaultValue={education || ''}
                  className="form-select"
                  style={{ fontSize: '0.875rem' }}
                >
                  <option value="">Any Qualification</option>
                  {educations.map((edu) => (
                    <option key={edu.id} value={edu.slug}>
                      {edu.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Order */}
              <div className="form-group">
                <label className="form-label">Sort Order</label>
                <select
                  name="sort"
                  defaultValue={sort}
                  className="form-select"
                  style={{ fontSize: '0.875rem' }}
                >
                  <option value="newest">Newest Published</option>
                  <option value="deadline">Closing Soonest (Deadline)</option>
                  <option value="oldest">Oldest Notices</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-sm"
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                Apply Filters
              </button>
            </form>
          </aside>

          {/* Circulars Results Grid */}
          <main>
            {circulars.length === 0 ? (
              <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                <Search size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem auto' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  No Circulars Found
                </h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '450px', margin: '0 auto 1.5rem auto' }}>
                  No active job notices matched your selected filter criteria. Try adjusting your keywords or clearing filters.
                </p>
                <Link href="/circulars" className="btn btn-primary">
                  Clear All Filters
                </Link>
              </div>
            ) : (
              <div className="grid-responsive">
                {circulars.map((circular) => (
                  <CircularCard key={circular.id} circular={circular} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
