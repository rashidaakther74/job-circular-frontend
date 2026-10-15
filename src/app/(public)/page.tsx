import Link from 'next/link';
import {
  Search,
  Sparkles,
  Flame,
  Building2,
  ArrowRight,
  CheckCircle2,
  FileText,
  Clock,
  ShieldCheck,
  Briefcase,
 
  ChevronRight,
  Bell,
  TrendingUp,
  Send,
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import CircularCard from '@/components/public/CircularCard';

export const revalidate = 0; // Fresh real-time data

export default async function HomePage() {
  const [jobsRes, categoriesRes, orgsRes] = await Promise.all([
    apiClient.getJobs({ limit: 50 }).catch(() => ({ data: [], pagination: { total: 0 } })),
    apiClient.getCategories().catch(() => ({ data: [] })),
    apiClient.getOrganizations({ limit: 12 }).catch(() => ({ data: [] })),
  ]);

  const circulars = jobsRes.data || [];
  const categories = categoriesRes.data || [];
  const organizations = orgsRes.data || [];

  const featuredCirculars = circulars.filter((c: any) => c.featured);
  const closingSoonCirculars = [...circulars]
    .sort((a: any, b: any) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 4);

  const totalVacancies = circulars.reduce((sum: number, c: any) => sum + (c.vacancy || 1), 0);

  return (
    <div style={{
      background: 'var(--bg-main)',
      color: 'var(--text-primary)',
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      WebkitFontSmoothing: 'antialiased',
      overflowX: 'hidden'
    }}>

      {/* 1. HERO SECTION */}
      <section style={{
        position: 'relative',
        padding: '5.5rem 1.5rem 5rem 1.5rem',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'linear-gradient(180deg, var(--bg-hero-start) 0%, var(--bg-hero-end) 100%)',
      }}>
        {/* Ambient Top Glow */}
        <div style={{
          position: 'absolute',
          top: '-160px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '500px',
          background: 'radial-gradient(circle at 50% 25%, var(--hero-glow-color) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>

          {/* Eyebrow Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.55rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            padding: '0.35rem 1rem',
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontWeight: 500,
            color: 'var(--text-secondary)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
            marginBottom: '1.75rem',
          }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              color: '#10B981',
              fontWeight: 600,
            }}>
              <ShieldCheck size={14} /> Verified Registry
            </span>
            <span style={{ color: '#CBD5E1' }}>•</span>
            <span>Bangladesh Recruitment Aggregator</span>
            <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
          </div>

          {/* Heading */}
          <h1 style={{
            fontSize: 'clamp(2.3rem, 5vw, 3.8rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            margin: '0 auto 1.25rem auto',
            color: 'var(--text-primary)',
          }}>
            Find Verified{' '}
            <span style={{
              background: 'linear-gradient(135deg, var(--hero-title-start) 40%, #2563EB 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Government & Private
            </span>{' '}
            Job Circulars
          </h1>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            maxWidth: '640px',
            margin: '0 auto 2.75rem auto',
            lineHeight: 1.6,
          }}>
            Real-time verified vacancy notices, official scanned PDF documents, and direct gateway access to recruitment portals across Bangladesh.
          </p>

          {/* Floating Search Console */}
          <div style={{
            maxWidth: '820px',
            margin: '0 auto',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-strong)',
            padding: '0.5rem',
            borderRadius: '14px',
            boxShadow: '0 12px 32px rgba(15, 23, 42, 0.06)',
          }}>
            <form action="/circulars" method="GET" style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              alignItems: 'center',
            }}>
              <div style={{ flex: '1 1 280px', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.85rem' }}>
                <Search size={18} style={{ color: 'var(--text-secondary)', flexShrink: 0 }} />
                <input
                  type="text"
                  name="q"
                  placeholder="Job title, ministry, bank, or organization (e.g. BCS, Officer)..."
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: 'var(--text-primary)',
                    fontSize: '0.92rem',
                    fontWeight: 500,
                  }}
                />
              </div>

              <div style={{ flex: '1 1 180px' }}>
                <select
                  name="category"
                  style={{
                    width: '100%',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    padding: '0.65rem 0.9rem',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  <option value="">All Categories</option>
                  {categories.map((cat: any) => (
                    <option key={cat.id} value={cat.slug}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                style={{
                  flex: '0 0 auto',
                  background: 'linear-gradient(135deg, #059669 0%, #4F46E5 100%)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '0.75rem 1.6rem',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  boxShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
                }}
              >
                <span>Search</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>

          {/* Quick Trending Tags */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.55rem',
            marginTop: '1.75rem',
            fontSize: '0.8rem',
          }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontWeight: 700,
              color: 'var(--text-secondary)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}>
              <TrendingUp size={13} style={{ color: 'var(--text-primary)' }} /> Trending:
            </span>
            {[
              { label: '47th BCS Circular', query: 'q=BCS' },
              { label: 'Bangladesh Bank AD', query: 'category=bank' },
              { label: 'Government Circulars', query: 'category=government' },
              { label: 'IT & Software', query: 'category=it-software' },
              { label: 'Healthcare & Pharma', query: 'category=healthcare' },
            ].map((tag) => (
              <Link
                key={tag.label}
                href={`/circulars?${tag.query}`}
                style={{
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontWeight: 500,
                }}
              >
                {tag.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. METRICS SHOWCASE */}
      <section style={{
        background: 'var(--bg-card)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '2.5rem 1.5rem',
      }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '2rem',
            textAlign: 'center',
          }}>
            {[
              { val: `${circulars.length}+`, label: 'Active Published Circulars', badge: 'Live Today' },
              { val: `${totalVacancies.toLocaleString()}+`, label: 'Total Verified Vacancies', badge: 'Official Total' },
              { val: `${organizations.length}+`, label: 'Recruiting Authorities', badge: 'Verified Bodies' },
              { val: '100%', label: 'Gateway Accuracy', badge: 'Scam-Free' },
            ].map((metric, idx) => (
              <div key={idx}>
                <span style={{
                  display: 'inline-block',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-subtle)',
                  padding: '0.15rem 0.55rem',
                  borderRadius: '999px',
                  marginBottom: '0.45rem'
                }}>
                  {metric.badge}
                </span>
                <div style={{
                  fontSize: '2.4rem',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: 'var(--text-primary)',
                  lineHeight: 1.1,
                  marginBottom: '0.25rem',
                }}>
                  {metric.val}
                </div>
                <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED CIRCULARS */}
      {featuredCirculars.length > 0 && (
        <section style={{ padding: '4.5rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-section-alt)' }}>
          <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '2.5rem',
            }}>
              <div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: '#2563EB',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: '0.35rem',
                }}>
                  <Sparkles size={14} /> High Priority
                </div>
                <h2 style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.025em', color: 'var(--text-primary)', margin: 0 }}>
                  Featured Job Circulars
                </h2>
              </div>

              <Link
                href="/circulars?featured=true"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 1rem',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text-primary)',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  background: 'var(--bg-card)',
                }}
              >
                <span>View All Featured</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.5rem',
            }}>
              {featuredCirculars.slice(0, 3).map((circular: any) => (
                <CircularCard key={circular.id} circular={circular} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. CLOSING SOON CIRCULARS */}
      <section style={{ padding: '4.5rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2.5rem',
          }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: '#E11D48',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '0.35rem',
              }}>
                <Flame size={14} /> Approaching Deadlines
              </div>
              <h2 style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.025em', color: 'var(--text-primary)', margin: 0 }}>
                Closing Soon Circulars
              </h2>
            </div>

            <Link
              href="/circulars?sort=deadline"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 1rem',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
                textDecoration: 'none',
                background: 'var(--bg-card)',
              }}
            >
              <span>View by Deadline</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}>
            {closingSoonCirculars.map((circular: any) => (
              <CircularCard key={circular.id} circular={circular} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section style={{ padding: '5rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-section-alt)' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3.5rem auto' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: '#10B981',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '0.4rem'
            }}>
              <CheckCircle2 size={14} /> Official Workflow
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.025em', color: 'var(--text-primary)', marginBottom: '0.65rem' }}>
              How CareerPulse Works
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              A zero-friction pipeline ensuring candidates discover, verify, and complete job applications legitimately.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            {[
              {
                step: '01',
                title: 'Curated & Cross-Checked',
                desc: 'Government gazettes, BG Press notices, and corporate portals are reviewed to filter out unverified posts.'
              },
              {
                step: '02',
                title: 'Original Scanned Notice',
                desc: 'Every vacancy page provides download access to the official PDF notification issued by the recruiter.'
              },
              {
                step: '03',
                title: 'Official Gateway Portal',
                desc: 'Apply directly via Teletalk, Ministry job portals, or verified enterprise ATS URLs without third-party mediation.'
              }
            ].map((st, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  padding: '2rem',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.02)',
                }}
              >
                <div style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: 'var(--text-secondary)',
                  letterSpacing: '0.05em',
                  marginBottom: '1rem',
                  background: 'var(--bg-subtle)',
                  display: 'inline-block',
                  padding: '0.15rem 0.55rem',
                  borderRadius: '4px'
                }}>
                  STEP {st.step}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
                  {st.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BROWSE BY CATEGORY */}
      <section style={{ padding: '5rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3.5rem auto' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--text-secondary)',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '0.45rem',
            }}>
              <Briefcase size={14} style={{ color: 'var(--text-primary)' }} /> Sectors & Disciplines
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.025em', color: 'var(--text-primary)', marginBottom: '0.65rem' }}>
              Explore Circulars by Category
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Browse active openings across government ministries, state banks, autonomous agencies, and leading private organizations.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.25rem',
          }}>
            {categories.slice(0, 8).map((cat: any) => (
              <Link
                key={cat.id}
                href={`/circulars?category=${cat.slug}`}
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.02)',
                }}
              >
                <div>
                  <div style={{
                    width: '2.6rem',
                    height: '2.6rem',
                    borderRadius: '8px',
                    background: '#0F172A',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.15rem',
                  }}>
                    <Briefcase size={16} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                    {cat.name}
                  </h3>
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                    {cat.description || `Browse active recruitments in ${cat.name}`}
                  </p>
                </div>

                <div style={{
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.8rem',
                }}>
                  <span style={{
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                    background: 'var(--bg-subtle)',
                    padding: '0.15rem 0.55rem',
                    borderRadius: '4px'
                  }}>
                    {cat._count?.jobs ?? 0} {cat._count?.jobs === 1 ? 'Notice' : 'Notices'}
                  </span>
                  <span style={{ color: '#2563EB', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                    Browse <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link
              href="/categories"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.7rem 1.5rem',
                border: '1px solid #0F172A',
                background: '#0F172A',
                color: '#FFFFFF',
                borderRadius: '8px',
                fontSize: '0.88rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <span>View All Categories & Departments</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. RECRUITING AUTHORITIES */}
      <section style={{ padding: '5rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-section-alt)' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2.5rem',
          }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--text-secondary)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '0.4rem',
              }}>
                <Building2 size={14} style={{ color: 'var(--text-primary)' }} /> Appointing Authorities
              </div>
              <h2 style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.025em', color: 'var(--text-primary)', margin: 0 }}>
                Top Recruiting Authorities
              </h2>
            </div>

            <Link
              href="/organizations"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 1rem',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
                textDecoration: 'none',
                background: 'var(--bg-card)',
              }}
            >
              <span>View All Organizations</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}>
            {organizations.slice(0, 4).map((org: any) => (
              <div
                key={org.id}
                style={{
                  padding: '1.65rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.02)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                    <div style={{
                      width: '2.75rem',
                      height: '2.75rem',
                      borderRadius: '8px',
                      background: 'var(--bg-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                      flexShrink: 0,
                    }}>
                      <Building2 size={18} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                        {org.name}
                      </h3>
                      {org.verified && (
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.2rem',
                          color: '#059669',
                          background: '#ECFDF5',
                          padding: '0.1rem 0.45rem',
                          borderRadius: '4px',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          marginTop: '3px',
                        }}>
                          <ShieldCheck size={11} /> Verified Recruiter
                        </div>
                      )}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.4rem' }}>
                    {org.description || 'Appointing authority for circular recruitment notices.'}
                  </p>
                </div>

                <div style={{
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {org._count?.jobs ?? 0} Active Notices
                  </span>

                  <Link
                    href={`/circulars?organization=${org.slug}`}
                    style={{
                      color: '#2563EB',
                      fontSize: '0.825rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                    }}
                  >
                    View <ArrowRight size={11} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INSTANT CIRCULAR ALERT SUBSCRIBER */}
      <section style={{ padding: '5.5rem 1.5rem', background: 'var(--bg-card)' }}>
        <div style={{ maxWidth: '920px', margin: '0 auto' }}>
          <div style={{
            background: '#0B132B',
            borderRadius: '20px',
            padding: '3.5rem 2rem',
            color: '#FFFFFF',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 16px 36px rgba(11, 19, 43, 0.15)'
          }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'rgba(255, 255, 255, 0.08)',
              padding: '0.3rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontWeight: 600,
              marginBottom: '1.5rem',
              letterSpacing: '0.04em'
            }}>
              <Bell size={13} style={{ color: '#10B981' }} /> INSTANT RECRUITMENT DISPATCH
            </div>

            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.025em', marginBottom: '1rem', color: '#FFFFFF' }}>
              Never Miss A High-Priority Circular
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', maxWidth: '540px', margin: '0 auto 2.25rem auto', lineHeight: 1.6 }}>
              Receive authentic notifications for 1st/2nd Class Govt Jobs, Bank AD, and top IT opportunities directly to your inbox.
            </p>

            <form style={{ maxWidth: '460px', margin: '0 auto', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <input
                type="email"
                placeholder="Enter your email address..."
                required
                style={{
                  flex: '1 1 250px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  padding: '0.75rem 1.15rem',
                  borderRadius: '8px',
                  color: '#FFFFFF',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#10B981',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  padding: '0.75rem 1.4rem',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
                }}
              >
                <span>Subscribe</span>
                <Send size={13} />
              </button>
            </form>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>
              Strictly zero spam. Unsubscribe at any time.
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}