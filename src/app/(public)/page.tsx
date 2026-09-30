import Link from 'next/link';
import { 
  Search, 
  Sparkles, 
  Flame, 
  Building2, 
  Landmark, 
  Code2, 
  Globe, 
  GraduationCap, 
  HardHat, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  Clock, 
  Users, 
  Briefcase 
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import CircularCard from '@/components/public/CircularCard';

export const revalidate = 0; // Fresh data

export default async function HomePage() {
  const [jobsRes, categoriesRes, orgsRes] = await Promise.all([
    apiClient.getJobs({ limit: 50 }).catch(() => ({ data: [], pagination: { total: 0 } })),
    apiClient.getCategories().catch(() => ({ data: [] })),
    apiClient.getOrganizations({ limit: 12 }).catch(() => ({ data: [] })),
  ]);

  const circulars = jobsRes.data || [];
  const categories = categoriesRes.data || [];
  const organizations = orgsRes.data || [];

  const featuredCirculars = circulars.filter((c) => c.featured);
  const closingSoonCirculars = [...circulars]
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 4);

  const totalVacancies = circulars.reduce((sum, c) => sum + (c.vacancy || 1), 0);

  return (
    <div>
      {/* 1. Hero Section */}
      <section style={{
        position: 'relative',
        padding: '5rem 0 4rem 0',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          {/* Eyebrow badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(16, 185, 129, 0.12)',
            color: '#10B981',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '1.5rem',
          }}>
            <Sparkles size={16} /> Bangladesh Premier Job Circular Publication Board
          </div>

          <h1 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            maxWidth: '900px',
            margin: '0 auto 1.25rem auto',
          }}>
            Find Verified{' '}
            <span style={{
              background: 'linear-gradient(135deg, #10B981 0%, #38BDF8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Government & Private
            </span>{' '}
            Job Circulars
          </h1>

          <p style={{
            fontSize: '1.15rem',
            color: 'var(--text-secondary)',
            maxWidth: '680px',
            margin: '0 auto 2.5rem auto',
            lineHeight: 1.6,
          }}>
            Real-time verified vacancy notices, official PDF circular documents, and direct links to official employer application portals.
          </p>

          {/* Hero Live Search Box */}
          <div style={{
            maxWidth: '820px',
            margin: '0 auto',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-strong)',
            padding: '0.75rem',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-lg), 0 0 35px rgba(16, 185, 129, 0.15)',
          }}>
            <form action="/circulars" method="GET" style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              alignItems: 'center',
            }}>
              <div style={{ flex: '1 1 280px', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.75rem' }}>
                <Search size={20} style={{ color: '#10B981', flexShrink: 0 }} />
                <input
                  type="text"
                  name="q"
                  placeholder="Job title, ministry, bank, or keyword (e.g., BCS, Officer, Engineer)..."
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                  }}
                />
              </div>

              <div style={{ flex: '1 1 180px' }}>
                <select
                  name="category"
                  className="form-select"
                  style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.875rem',
                    padding: '0.65rem 1rem',
                  }}
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                style={{ flex: '0 0 auto' }}
              >
                Search Circulars
              </button>
            </form>
          </div>

          {/* Quick Trending Tags */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.6rem',
            marginTop: '1.5rem',
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
          }}>
            <span style={{ fontWeight: 600 }}>Popular:</span>
            <Link href="/circulars?q=BCS" className="badge badge-govt">47th BCS</Link>
            <Link href="/circulars?category=bank" className="badge badge-bank">Bangladesh Bank AD</Link>
            <Link href="/circulars?category=government" className="badge badge-govt">Government Circulars</Link>
            <Link href="/circulars?category=it-software" className="badge badge-tech">IT & Software</Link>
            <Link href="/circulars?category=healthcare" className="badge badge-warning">Healthcare</Link>
          </div>
        </div>
      </section>

      {/* 2. Platform Key Metrics Bar */}
      <section style={{
        background: 'rgba(17, 24, 39, 0.6)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '2rem 0',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            textAlign: 'center',
          }}>
            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#10B981', fontFamily: 'var(--font-display)' }}>
                {circulars.length}+
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Active Published Circulars
              </div>
            </div>

            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#38BDF8', fontFamily: 'var(--font-display)' }}>
                {totalVacancies.toLocaleString()}+
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Total Verified Vacancies
              </div>
            </div>

            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#F59E0B', fontFamily: 'var(--font-display)' }}>
                {organizations.length}+
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Recruiting Authorities & Ministries
              </div>
            </div>

            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#A78BFA', fontFamily: 'var(--font-display)' }}>
                100%
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Verified Official Gateways
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured & High-Priority Circulars */}
      {featuredCirculars.length > 0 && (
        <section style={{ padding: '4rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="container">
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
                  gap: '0.4rem',
                  color: '#10B981',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: '0.35rem',
                }}>
                  <Sparkles size={16} /> Top Recruitment Notices
                </div>
                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>
                  Featured Job Circulars
                </h2>
              </div>

              <Link href="/circulars?featured=true" className="btn btn-outline btn-sm" style={{ gap: '0.4rem' }}>
                <span>View All Featured</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid-responsive">
              {featuredCirculars.slice(0, 3).map((circular) => (
                <CircularCard key={circular.id} circular={circular} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Urgent Closing Soon Circulars */}
      <section style={{ padding: '4rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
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
                gap: '0.4rem',
                color: '#F43F5E',
                fontSize: '0.8rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.35rem',
              }}>
                <Flame size={16} /> Deadlines Approaching Fast
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>
                Closing Soon Circulars
              </h2>
            </div>

            <Link href="/circulars?sort=deadline" className="btn btn-outline btn-sm" style={{ gap: '0.4rem' }}>
              <span>View by Deadline</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-responsive">
            {closingSoonCirculars.map((circular) => (
              <CircularCard key={circular.id} circular={circular} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Browse by Category */}
      <section style={{ padding: '4.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem auto' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#10B981',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.35rem',
            }}>
              <Briefcase size={16} /> Sectors & Disciplines
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              Explore Circulars by Category
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Filter job openings across government ministries, state banks, autonomous agencies, and leading private organizations.
            </p>
          </div>

          <div className="grid-responsive">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                href={`/circulars?category=${cat.slug}`}
                className="glass-card-interactive"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                }}
              >
                <div>
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(16, 185, 129, 0.12)',
                    color: '#10B981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem',
                  }}>
                    <Briefcase size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                    {cat.name}
                  </h3>
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem' }}>
                    {cat.description || `Browse active recruitments in ${cat.name}`}
                  </p>
                </div>

                <div style={{
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.8rem',
                }}>
                  <span style={{ color: '#10B981', fontWeight: 700 }}>
                    {cat._count?.jobs ?? 0} Circular{cat._count?.jobs === 1 ? '' : 's'}
                  </span>
                  <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    Browse <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link href="/categories" className="btn btn-outline">
              View All Categories & Departments <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Recruiting Authorities Showcase */}
      <section style={{ padding: '4.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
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
                gap: '0.4rem',
                color: '#10B981',
                fontSize: '0.8rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.35rem',
              }}>
                <Building2 size={16} /> Recruiting Authorities
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>
                Top Recruiting Bodies
              </h2>
            </div>

            <Link href="/organizations" className="btn btn-outline btn-sm">
              View All Organizations <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-responsive">
            {organizations.slice(0, 4).map((org) => (
              <div
                key={org.id}
                className="glass-card"
                style={{
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{
                      width: '2.75rem',
                      height: '2.75rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#10B981',
                      border: '1px solid var(--border-subtle)',
                    }}>
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {org.name}
                      </h3>
                      {org.verified && (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#10B981', fontSize: '0.75rem', fontWeight: 600 }}>
                          <ShieldCheck size={13} /> Verified Recruiter
                        </div>
                      )}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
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
                  <span style={{ fontSize: '0.8rem', color: '#10B981', fontWeight: 700 }}>
                    {org._count?.jobs ?? 0} Active Notices
                  </span>

                  <Link
                    href={`/circulars?organization=${org.slug}`}
                    className="btn btn-ghost btn-sm"
                    style={{ color: '#10B981', padding: '0.25rem 0.5rem' }}
                  >
                    View Jobs <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Key Candidate Features */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3.5rem auto' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.75rem' }}>
              Engineered for Bangladesh Career Aspirants
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
              Eliminating fake circulars and missed deadlines with precision candidate tools.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
          }}>
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{
                width: '3.25rem',
                height: '3.25rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(16, 185, 129, 0.15)',
                color: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
              }}>
                <FileText size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Original PDF Circulars
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Every published circular includes the official scanned notification PDF and Teletalk application link for 100% authenticity.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{
                width: '3.25rem',
                height: '3.25rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(56, 189, 248, 0.15)',
                color: '#38BDF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
              }}>
                <CheckCircle2 size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Personal Application Diary
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Save user roll numbers, transaction IDs, admit card download links, and exam dates in your private candidate diary.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{
                width: '3.25rem',
                height: '3.25rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(245, 158, 11, 0.15)',
                color: '#F59E0B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
              }}>
                <Clock size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Deadline Alerts
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Real-time urgency indicators and countdowns ensure you never miss an application payment or submission window.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
