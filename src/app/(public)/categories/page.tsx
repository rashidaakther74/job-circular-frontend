import Link from 'next/link';
import {
  Briefcase,
  ArrowRight,
  Layers,
  GraduationCap,
  ShieldCheck,
  Landmark,
  Cpu,
  Stethoscope,
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';

export const revalidate = 0;

// ক্যাটাগরি স্লাগ অনুযায়ী স্পেসিফিক আইকন ও সেক্টর নির্ধারণের হেল্পার
function getCategoryMeta(slug: string, name: string) {
  const s = slug.toLowerCase() + ' ' + name.toLowerCase();

  if (s.includes('bank') || s.includes('finance') || s.includes('account')) {
    return { icon: Landmark, sector: 'Banking & Finance' };
  }
  if (s.includes('govt') || s.includes('ministry') || s.includes('bcs') || s.includes('commission')) {
    return { icon: ShieldCheck, sector: 'Public Sector' };
  }
  if (s.includes('it') || s.includes('software') || s.includes('tech') || s.includes('engineer')) {
    return { icon: Cpu, sector: 'IT & Engineering' };
  }
  if (s.includes('education') || s.includes('teacher') || s.includes('school') || s.includes('college')) {
    return { icon: GraduationCap, sector: 'Education & Training' };
  }
  if (s.includes('health') || s.includes('medical') || s.includes('doctor') || s.includes('pharma')) {
    return { icon: Stethoscope, sector: 'Healthcare & Medical' };
  }
  return { icon: Briefcase, sector: 'Corporate & Services' };
}

export default async function CategoriesPage() {
  const res = await apiClient.getCategories().catch(() => ({ data: [] }));
  const categories = res.data || [];

  // মোট একটিভ সার্কুলার ক্যালকুলেশন
  const totalNotices = categories.reduce((acc, cat) => acc + (cat._count?.jobs ?? 0), 0);

  return (
    <div className="categories-page" style={{ background: 'var(--bg-main)', minHeight: '100vh', padding: '3rem 0 6rem 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.25rem' }}>

        {/* Top Header & Live Metric Counters */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xl)',
          padding: '2.5rem 2rem',
          marginBottom: '2.5rem',
          boxShadow: 'var(--shadow-md)',
        }}>
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              background: 'var(--bg-subtle)',
              padding: '0.35rem 0.85rem',
              marginBottom: '1rem',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-full)',
            }}>
              <Layers size={14} style={{ color: 'var(--secondary)' }} />
              <span style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}>
                Official Recruitment Sectors
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.2rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              margin: '0 0 0.75rem 0',
              lineHeight: 1.2,
            }}>
              Explore Job Circulars by Industry & Ministry
            </h1>

            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
              lineHeight: 1.6,
              margin: '0 auto 2rem auto',
            }}>
              Find verified notices categorized across government commissions, autonomous boards, financial institutions, and multinational corporations.
            </p>

            {/* Quick Live Stats Badge */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '1rem',
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '1.75rem',
            }} className="categories-stats">
              <div style={{ textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {categories.length}
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Active Categories
                </span>
              </div>

              <div style={{ textAlign: 'center', borderLeft: '1px solid var(--border-subtle)', borderRight: '1px solid var(--border-subtle)' }}>
                <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>
                  {totalNotices}
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Live Vacancies
                </span>
              </div>

              <div style={{ textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  100%
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Verified Circulars
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Directory Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
          gap: '1.25rem',
        }} className="categories-grid">
          {categories.map((cat) => {
            const count = cat._count?.jobs ?? 0;
            const meta = getCategoryMeta(cat.slug, cat.name);
            const IconComponent = meta.icon;
            const hasActiveJobs = count > 0;

            return (
              <Link
                key={cat.id}
                href={`/circulars?category=${cat.slug}`}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-sm)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
                }}
                className="category-directory-card group"
              >
                {/* Active Indicator Top Stripe */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: hasActiveJobs ? 'linear-gradient(90deg, var(--primary), var(--secondary))' : 'var(--border-subtle)',
                }} />

                <div>
                  {/* Category Top Row: Icon + Count Badge */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.25rem',
                  }}>
                    <div style={{
                      width: '3.25rem',
                      height: '3.25rem',
                      background: hasActiveJobs
                        ? 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)'
                        : 'var(--bg-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: hasActiveJobs ? '#FFFFFF' : 'var(--text-muted)',
                      boxShadow: hasActiveJobs ? 'var(--shadow-sm)' : 'none',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                    }}>
                      <IconComponent size={22} />
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      background: hasActiveJobs ? 'var(--primary-light)' : 'var(--bg-subtle)',
                      border: `1px solid var(${hasActiveJobs ? '--border-primary' : '--border-subtle'})`,
                      padding: '0.3rem 0.65rem',
                      borderRadius: 'var(--radius-full)',
                    }}>
                      {hasActiveJobs && (
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: 'var(--primary)',
                          display: 'inline-block',
                        }} />
                      )}
                      <span style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: hasActiveJobs ? 'var(--primary)' : 'var(--text-muted)',
                      }}>
                        {count} {count === 1 ? 'Notice' : 'Notices'}
                      </span>
                    </div>
                  </div>

                  {/* Sector Tag */}
                  <span style={{
                    display: 'inline-block',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--text-secondary)',
                    marginBottom: '0.35rem',
                  }}>
                    {meta.sector}
                  </span>

                  {/* Category Name */}
                  <h2 style={{
                    fontSize: '1.2rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.02em',
                    margin: '0 0 0.5rem 0',
                    lineHeight: 1.3,
                  }}>
                    {cat.name}
                  </h2>

                  {/* Description */}
                  <p style={{
                    fontSize: '0.86rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.55,
                    margin: '0 0 1.5rem 0',
                  }}>
                    {cat.description || `Explore current recruitment notices, exam schedules, and results published under ${cat.name}.`}
                  </p>
                </div>

                {/* Footer Action Row */}
                <div style={{
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                  }}>
                    CareerPulse Verified
                  </span>

                  <span style={{
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                  }} className="group-hover:translate-x-1 transition-transform">
                    Browse All <ArrowRight size={14} />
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