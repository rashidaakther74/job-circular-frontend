import Link from 'next/link';
import { Logo } from '@/utils/logo';
import { ShieldCheck, ArrowRight } from '@/components/common/Icons';

export default function Footer() {
  return (
    <footer style={{
      background: '#FFFFFF',
      borderTop: '1px solid #E2E8F0',
      padding: '4rem 1.5rem 2rem 1.5rem',
      color: '#0F172A',
    }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>

        {/* Main Columns Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid #F1F5F9',
        }}>
          {/* Col 1: Brand & Identity */}
          <div style={{ maxWidth: '340px' }}>
            <div style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>
              <Logo />
            </div>

            <p style={{
              fontSize: '0.86rem',
              color: '#64748B',
              lineHeight: 1.6,
              marginBottom: '1.25rem',
            }}>
              Bangladesh&apos;s verified recruitment gateway tracking ministries, autonomous authorities, commercial banks, and enterprises.
            </p>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: '#EFF6FF',
              border: '1px solid #DBEAFE',
              padding: '0.35rem 0.75rem',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: '#1D4ED8',
            }}>
              <ShieldCheck size={14} /> Official Gateways Verified
            </div>
          </div>

          {/* Col 2: Top Categories */}
          <div>
            <div style={{
              fontSize: '0.78rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#0F172A',
              marginBottom: '1.25rem',
            }}>
              Job Disciplines
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.85rem' }}>
              {[
                { name: 'Government Ministries', href: '/circulars?category=govt' },
                { name: 'Banking & Financial', href: '/circulars?category=bank' },
                { name: 'Autonomous & Boards', href: '/circulars?category=autonomous' },
                { name: 'IT & Software Engineering', href: '/circulars?category=it' },
                { name: 'Medical & Healthcare', href: '/circulars?category=medical' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    style={{ color: '#64748B', textDecoration: 'none', transition: 'color 0.15s ease' }}
                    className="hover:text-blue-600"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Candidate Portal */}
          <div>
            <div style={{
              fontSize: '0.78rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#0F172A',
              marginBottom: '1.25rem',
            }}>
              Candidate Suite
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.85rem' }}>
              {[
                { name: 'About The Team', href: '/about' },
                { name: 'Application Tracker', href: '/user' },
                { name: 'Saved Circulars', href: '/user/bookmarks' },
                { name: 'Recruiting Authorities', href: '/organizations' },
                { name: 'Sectors & Categories', href: '/categories' },
                { name: 'Search Job Notices', href: '/circulars' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    style={{ color: '#64748B', textDecoration: 'none', transition: 'color 0.15s ease' }}
                    className="hover:text-blue-600"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Platform Policies */}
          <div>
            <div style={{
              fontSize: '0.78rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#0F172A',
              marginBottom: '1.25rem',
            }}>
              Compliance & Contact
            </div>
            <p style={{
              fontSize: '0.82rem',
              color: '#64748B',
              lineHeight: 1.55,
              marginBottom: '1rem',
            }}>
              CareerPulse does not charge applicants. We redirect users exclusively to official government and employer recruitment systems.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.82rem' }}>
              <Link href="/about" style={{ color: '#2563EB', fontWeight: 600, textDecoration: 'none' }}>
                Engineering Team & Vision &rarr;
              </Link>
              <Link href="/team-inbox" style={{ color: '#2563EB', fontWeight: 600, textDecoration: 'none' }}>
                Contact Engineering Inbox &rarr;
              </Link>
              <Link href="/privacy" style={{ color: '#64748B', textDecoration: 'none' }}>
                Privacy Policy & Candidate Rights &rarr;
              </Link>
              <Link href="/terms" style={{ color: '#64748B', textDecoration: 'none' }}>
                Terms of Service & Aggregation &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Server Indicator */}
        <div style={{
          paddingTop: '1.75rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          fontSize: '0.8rem',
          color: '#64748B',
        }}>
          <div>
            &copy; 2026 CareerPulse Bangladesh. Official Recruitment Repository.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{
              width: '7px',
              height: '7px',
              background: '#2563EB',
              borderRadius: '0px',
              display: 'inline-block',
            }} />
            <span style={{ fontWeight: 600, color: '#334155' }}>
              Official Application Gateways Active
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}