import Link from 'next/link';
import {
  Briefcase,
  ArrowRight,
  Layers,
  Building2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  
  Landmark,

  
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import { Cpu } from 'lucide-react';
import { Stethoscope } from 'lucide-react';

export const revalidate = 0;

// ক্যাটাগরি স্লাগ অনুযায়ী স্পেসিফিক আইকন ও সেক্টর নির্ধারণের হেল্পার
function getCategoryMeta(slug: string, name: string) {
  const s = slug.toLowerCase() + ' ' + name.toLowerCase();

  if (s.includes('bank') || s.includes('finance') || s.includes('account')) {
    return { icon: Landmark, sector: 'Banking & Finance', tagColor: '#2563EB' };
  }
  if (s.includes('govt') || s.includes('ministry') || s.includes('bcs') || s.includes('commission')) {
    return { icon: ShieldCheck, sector: 'Public Sector', tagColor: '#0F172A' };
  }
  if (s.includes('it') || s.includes('software') || s.includes('tech') || s.includes('engineer')) {
    return { icon: Cpu, sector: 'IT & Engineering', tagColor: '#2563EB' };
  }
  if (s.includes('education') || s.includes('teacher') || s.includes('school') || s.includes('college')) {
    return { icon: GraduationCap, sector: 'Education & Training', tagColor: '#475569' };
  }
  if (s.includes('health') || s.includes('medical') || s.includes('doctor') || s.includes('pharma')) {
    return { icon: Stethoscope, sector: 'Healthcare & Medical', tagColor: '#2563EB' };
  }
  return { icon: Briefcase, sector: 'Corporate & Services', tagColor: '#475569' };
}

export default async function CategoriesPage() {
  const res = await apiClient.getCategories().catch(() => ({ data: [] }));
  const categories = res.data || [];

  // মোট একটিভ সার্কুলার ক্যালকুলেশন
  const totalNotices = categories.reduce((acc, cat) => acc + (cat._count?.jobs ?? 0), 0);

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '3rem 0 6rem 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.25rem' }}>

        {/* Top Header & Live Metric Counters */}
        <div style={{
          background: '#FFFFFF',
          border: '1px solid #E2E8F0',
          padding: '2.5rem 2rem',
          marginBottom: '2.5rem',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
        }}>
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              background: '#F1F5F9',
              padding: '0.35rem 0.85rem',
              marginBottom: '1rem',
              border: '1px solid #E2E8F0',
            }}>
              <Layers size={14} style={{ color: '#2563EB' }} />
              <span style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                color: '#0F172A',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}>
                Official Recruitment Sectors
              </span>
            </div>

            <h1 style={{
              fontSize: '2.2rem',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.03em',
              margin: '0 0 0.75rem 0',
              lineHeight: 1.2,
            }}>
              Explore Job Circulars by Industry & Ministry
            </h1>

            <p style={{
              color: '#64748B',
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
              borderTop: '1px solid #F1F5F9',
              paddingTop: '1.75rem',
            }}>
              <div style={{ textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>
                  {categories.length}
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Active Categories
                </span>
              </div>

              <div style={{ textAlign: 'center', borderLeft: '1px solid #F1F5F9', borderRight: '1px solid #F1F5F9' }}>
                <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: '#2563EB' }}>
                  {totalNotices}
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Live Vacancies
                </span>
              </div>

              <div style={{ textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>
                  100%
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Verified Circulars
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Directory Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '1.35rem',
        }}>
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
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  borderRadius: '0px',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                className="group transition-all duration-200 hover:-translate-y-1 hover:border-blue-600 hover:shadow-xl"
              >
                {/* Active Indicator Top Stripe */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: hasActiveJobs ? 'linear-gradient(90deg, #0F172A, #2563EB)' : '#E2E8F0',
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
                        ? 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)'
                        : '#F1F5F9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: hasActiveJobs ? '#FFFFFF' : '#64748B',
                      boxShadow: hasActiveJobs ? '0 4px 14px rgba(37, 99, 235, 0.25)' : 'none',
                      borderRadius: '0px',
                    }}>
                      <IconComponent size={22} />
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      background: hasActiveJobs ? '#EFF6FF' : '#F8FAFC',
                      border: `1px solid ${hasActiveJobs ? '#BFDBFE' : '#E2E8F0'}`,
                      padding: '0.3rem 0.65rem',
                    }}>
                      {hasActiveJobs && (
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: '#2563EB',
                          display: 'inline-block',
                        }} />
                      )}
                      <span style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: hasActiveJobs ? '#1E40AF' : '#64748B',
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
                    color: '#64748B',
                    marginBottom: '0.35rem',
                  }}>
                    {meta.sector}
                  </span>

                  {/* Category Name */}
                  <h2 style={{
                    fontSize: '1.2rem',
                    fontWeight: 800,
                    color: '#0F172A',
                    letterSpacing: '-0.02em',
                    margin: '0 0 0.5rem 0',
                    lineHeight: 1.3,
                  }}>
                    {cat.name}
                  </h2>

                  {/* Description */}
                  <p style={{
                    fontSize: '0.86rem',
                    color: '#64748B',
                    lineHeight: 1.55,
                    margin: '0 0 1.5rem 0',
                  }}>
                    {cat.description || `Explore current recruitment notices, exam schedules, and results published under ${cat.name}.`}
                  </p>
                </div>

                {/* Footer Action Row */}
                <div style={{
                  borderTop: '1px solid #F1F5F9',
                  paddingTop: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: '#94A3B8',
                  }}>
                    CareerPulse Verified
                  </span>

                  <span style={{
                    color: '#2563EB',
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