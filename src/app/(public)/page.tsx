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
import { getAllCirculars, INITIAL_CATEGORIES, INITIAL_ORGANIZATIONS } from '@/lib/data-store';
import CircularCard from '@/components/public/CircularCard';

export default async function HomePage() {
  const circulars = await getAllCirculars();
  const featuredCirculars = circulars.filter((c) => c.isFeatured);
  const closingSoonCirculars = [...circulars].sort(
    (a, b) => new Date(a.applicationDeadline).getTime() - new Date(b.applicationDeadline).getTime()
  ).slice(0, 4);

  const totalVacancies = circulars.reduce((sum, c) => sum + c.vacancies, 0);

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
            <Sparkles size={16} /> Bangladesh's Premier Job Circular Publication Board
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
                  placeholder="Job title, department, or keyword (e.g., BCS, Officer, Engineer)..."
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
                  {INITIAL_CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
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
            <span style={{ fontWeight: 600 }}>Trending:</span>
            <Link href="/circulars?q=BCS" className="badge badge-govt">47th BCS</Link>
            <Link href="/circulars?category=bank-financial" className="badge badge-bank">Bangladesh Bank AD</Link>
            <Link href="/circulars?q=Combined" className="badge badge-bank">Combined 8 Banks</Link>
            <Link href="/circulars?orgType=GOVERNMENT" className="badge badge-govt">Teletalk Circulars</Link>
            <Link href="/circulars?category=it-software" className="badge badge-tech">IT & Software</Link>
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
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#818CF8', fontFamily: 'var(--font-display)' }}>
                100%
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Official Employer Portals Only
              </div>
            </div>

            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#FBBF24', fontFamily: 'var(--font-display)' }}>
                85,000+
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Monthly Job Seekers Assisted
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Urgent Deadlines Closing Soon */}
      <section style={{ padding: '4.5rem 0' }}>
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
                marginBottom: '0.4rem',
              }}>
                <Flame size={16} /> Urgent Closing Notices
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>
                Application Deadlines Approaching
              </h2>
            </div>

            <Link href="/circulars" className="btn btn-outline btn-sm">
              View All Circulars <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-responsive">
            {closingSoonCirculars.map((circ) => (
              <CircularCard key={circ.id} circular={circ} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Explore by Category */}
      <section style={{
        padding: '4.5rem 0',
        background: 'rgba(17, 24, 39, 0.4)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem auto' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem' }}>
              Explore Circulars by Sector
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
              Find recruitment notices organized by civil service cadres, banking, technology, development, and engineering.
            </p>
          </div>

          <div className="grid-features">
            {INITIAL_CATEGORIES.map((cat) => {
              const count = circulars.filter((c) => c.category.slug === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/circulars?category=${cat.slug}`}
                  className="glass-card-interactive"
                  style={{
                    padding: '1.5rem',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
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
                      border: '1px solid rgba(16, 185, 129, 0.25)',
                    }}>
                      <Briefcase size={22} />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-primary)' }}>
                      {cat.name}
                    </h3>
                    <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {cat.description}
                    </p>
                  </div>
                  <div style={{
                    marginTop: '1.25rem',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: '#10B981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <span>{count} Open Notice{count === 1 ? '' : 's'}</span>
                    <ArrowRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured High-Vacancy Circulars */}
      <section style={{ padding: '4.5rem 0' }}>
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
                marginBottom: '0.4rem',
              }}>
                <Sparkles size={16} /> Top Vacancy Announcements
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>
                Featured Job Circulars
              </h2>
            </div>

            <Link href="/circulars" className="btn btn-outline btn-sm">
              Explore All <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-responsive">
            {featuredCirculars.map((circ) => (
              <CircularCard key={circ.id} circular={circ} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Top Recruiting Organizations Showcase */}
      <section style={{
        padding: '4.5rem 0',
        background: 'rgba(17, 24, 39, 0.4)',
        borderTop: '1px solid var(--border-subtle)',
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem auto' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem' }}>
              Top Recruiting Authorities
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
              Direct access to government commissions, public banks, and verified corporate recruiters.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            {INITIAL_ORGANIZATIONS.map((org) => {
              const count = circulars.filter((c) => c.organization.id === org.id).length;
              return (
                <div
                  key={org.id}
                  className="glass-card"
                  style={{
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      marginBottom: '0.75rem',
                    }}>
                      <div style={{
                        width: '2.5rem',
                        height: '2.5rem',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#10B981',
                      }}>
                        <Building2 size={20} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {org.name}
                        </h4>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {org.location}
                        </div>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {org.description}
                    </p>
                  </div>

                  <div style={{
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '0.75rem',
                    marginTop: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.825rem',
                  }}>
                    <span style={{ color: '#10B981', fontWeight: 600 }}>{count} Active Circular{count === 1 ? '' : 's'}</span>
                    <Link href={`/circulars?q=${encodeURIComponent(org.name)}`} style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                      View Circulars →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Candidate Diary & Advisory Callout */}
      <section style={{ padding: '4.5rem 0' }}>
        <div className="container">
          <div className="glass-card" style={{
            padding: '3rem',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(99, 102, 241, 0.08) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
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
                marginBottom: '0.5rem',
              }}>
                <CheckCircle2 size={16} /> Personal Application Diary
              </div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, lineHeight: 1.25, marginBottom: '1rem' }}>
                Never Lose Track of an Application or Exam Date
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                After applying on the official Teletalk or employer website, record your Roll Number, payment transaction code, and exam schedule in your personal CareerPulse Candidate Diary.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Link href="/user" className="btn btn-primary btn-lg">
                  Go to My Tracker
                </Link>
                <Link href="/login" className="btn btn-outline btn-lg">
                  Demo Sign In
                </Link>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.5rem',
            }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: '#10B981' }}>
                How CareerPulse Works:
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', gap: '0.75rem' }}>
                  <span style={{ color: '#10B981', fontWeight: 800 }}>01.</span>
                  <span><strong>Verified Circular Publishing:</strong> We extract and publish eligibility, vacancies, and official notices from government and verified authorities.</span>
                </li>
                <li style={{ display: 'flex', gap: '0.75rem' }}>
                  <span style={{ color: '#10B981', fontWeight: 800 }}>02.</span>
                  <span><strong>Direct Employer Links:</strong> Click "Apply on Official Portal" to submit your form on the authentic recruitment website (e.g., BPSC Teletalk, Bangladesh Bank).</span>
                </li>
                <li style={{ display: 'flex', gap: '0.75rem' }}>
                  <span style={{ color: '#10B981', fontWeight: 800 }}>03.</span>
                  <span><strong>Personal Candidate Diary:</strong> Keep track of your user IDs, exam notifications, and admit card download notices in your personal dashboard.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
