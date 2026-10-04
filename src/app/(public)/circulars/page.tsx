import Link from 'next/link';
import {
  Search,
  Filter,
  RefreshCw,
  
  Briefcase
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import CircularCard from '@/components/public/CircularCard';
import { SlidersHorizontal } from 'lucide-react';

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
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '2.5rem 0 5rem 0' }}>
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 1.25rem' }}>

        {/* Header Title Bar */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem',
          marginBottom: '2rem',
          background: '#FFFFFF',
          border: '1px solid #E2E8F0',
          padding: '1.5rem 2rem',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '1.75rem',
                height: '1.75rem',
                background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                color: '#FFFFFF',
              }}>
                <Briefcase size={14} />
              </span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Recruitment Directory
              </span>
            </div>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', margin: 0 }}>
              All Job Circulars & Notices
            </h1>
            <p style={{ color: '#64748B', fontSize: '0.85rem', marginTop: '0.35rem' }}>
              Showing <strong style={{ color: '#0F172A' }}>{circulars.length}</strong> verified recruitment notice{circulars.length === 1 ? '' : 's'}
              {search && ` matching "${search}"`}
              {category && ` in category "${category}"`}
              {location && ` in "${location}"`}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link
              href="/circulars"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.55rem 1rem',
                fontSize: '0.825rem',
                fontWeight: 600,
                color: '#0F172A',
                background: '#FFFFFF',
                border: '1px solid #CBD5E1',
                textDecoration: 'none',
                transition: 'all 0.15s ease',
              }}
            >
              <RefreshCw size={13} style={{ color: '#2563EB' }} /> Reset Filters
            </Link>
          </div>
        </div>

        {/* Main Content Layout (Filter: 240px কমপ্যাক্ট, Circulars: 1fr সর্বোচ্চ বড়) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '240px 1fr',
          gap: '1.75rem',
          alignItems: 'start',
        }}>
          {/* Compact Filter Sidebar */}
          <aside style={{
            background: '#FFFFFF',
            border: '1px solid #E2E8F0',
            padding: '1.25rem',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
            position: 'sticky',
            top: '5.5rem',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.2rem',
              borderBottom: '1px solid #E2E8F0',
              paddingBottom: '0.75rem',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                fontSize: '0.88rem',
                color: '#0F172A',
                letterSpacing: '-0.01em',
              }}>
                <SlidersHorizontal size={15} style={{ color: '#2563EB' }} />
                <span>Filters</span>
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, background: '#F1F5F9', color: '#475569', padding: '1px 5px' }}>
                Refine
              </span>
            </div>

            <form method="GET" action="/circulars">
              {/* Keyword Search */}
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                  Search Keyword
                </label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <span style={{ position: 'absolute', left: '0.75rem', color: '#94A3B8', display: 'flex', pointerEvents: 'none' }}>
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    name="q"
                    defaultValue={search || ''}
                    placeholder="Search titles..."
                    style={{
                      width: '100%',
                      padding: '0.55rem 0.75rem 0.55rem 2.1rem',
                      border: '1px solid #CBD5E1',
                      fontSize: '0.82rem',
                      color: '#0F172A',
                      outline: 'none',
                      background: '#FFFFFF',
                      borderRadius: '0px',
                    }}
                  />
                </div>
              </div>

              {/* Category */}
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                  Job Category
                </label>
                <select
                  name="category"
                  defaultValue={category || ''}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.75rem',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.82rem',
                    color: '#0F172A',
                    outline: 'none',
                    background: '#FFFFFF',
                    borderRadius: '0px',
                    cursor: 'pointer',
                  }}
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
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                  Location / District
                </label>
                <select
                  name="location"
                  defaultValue={location || ''}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.75rem',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.82rem',
                    color: '#0F172A',
                    outline: 'none',
                    background: '#FFFFFF',
                    borderRadius: '0px',
                    cursor: 'pointer',
                  }}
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
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                  Qualification
                </label>
                <select
                  name="education"
                  defaultValue={education || ''}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.75rem',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.82rem',
                    color: '#0F172A',
                    outline: 'none',
                    background: '#FFFFFF',
                    borderRadius: '0px',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">Any Level</option>
                  {educations.map((edu) => (
                    <option key={edu.id} value={edu.slug}>
                      {edu.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Order */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                  Sort Order
                </label>
                <select
                  name="sort"
                  defaultValue={sort}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.75rem',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.82rem',
                    color: '#0F172A',
                    outline: 'none',
                    background: '#FFFFFF',
                    borderRadius: '0px',
                    cursor: 'pointer',
                  }}
                >
                  <option value="newest">Newest</option>
                  <option value="deadline">Closing Soon</option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '0.65rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                  border: 'none',
                  borderRadius: '0px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(37, 99, 235, 0.25)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem',
                  transition: 'opacity 0.15s ease',
                }}
              >
                <Filter size={13} /> Apply Filters
              </button>
            </form>
          </aside>

          {/* Wider Circulars Results Container */}
          <main style={{ minWidth: 0, width: '100%' }}>
            {circulars.length === 0 ? (
              <div style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                padding: '4.5rem 2rem',
                textAlign: 'center',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
              }}>
                <div style={{
                  width: '3.5rem',
                  height: '3.5rem',
                  margin: '0 auto 1.25rem auto',
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#64748B',
                }}>
                  <Search size={26} />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.4rem' }}>
                  No Circulars Found
                </h3>
                <p style={{ color: '#64748B', fontSize: '0.875rem', maxWidth: '420px', margin: '0 auto 1.75rem auto', lineHeight: 1.5 }}>
                  No active job notices matched your selected filter criteria. Try adjusting your search query or clear existing filters.
                </p>
                <Link
                  href="/circulars"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.65rem 1.6rem',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                    textDecoration: 'none',
                    borderRadius: '0px',
                    boxShadow: '0 4px 14px rgba(37, 99, 235, 0.28)',
                  }}
                >
                  <RefreshCw size={14} /> Clear All Filters
                </Link>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                gap: '1.25rem',
                width: '100%',
              }}>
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