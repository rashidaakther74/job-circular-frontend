import Link from 'next/link';
import {
  Building2,
  ShieldCheck,
  ArrowRight,
  MapPin,
  Globe,
  Search,
  CheckCircle2,
  Briefcase,
  Layers
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';

export const revalidate = 0;

function getOrgTypePill(type: string) {
  switch (type?.toUpperCase()) {
    case 'GOVERNMENT':
      return { label: 'Govt Ministry / Dept', bg: '#0F172A', text: '#FFFFFF' };
    case 'BANK':
    case 'AUTONOMOUS':
      return { label: 'Autonomous / Bank', bg: '#2563EB', text: '#FFFFFF' };
    default:
      return { label: 'Private / Corporate', bg: '#F1F5F9', text: '#334155' };
  }
}

export default async function OrganizationsPage() {
  const res = await apiClient.getOrganizations({ limit: 60 }).catch(() => ({ data: [] }));
  const organizations = res.data || [];

  return (
    <div style={{ background: 'var(--bg-subtle)', minHeight: '100vh', padding: '2.5rem 0 5rem 0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.25rem' }}>

        {/* Clean & Balanced Header Section */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          padding: '2.5rem 2rem',
          marginBottom: '2rem',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
            <div style={{ maxWidth: '680px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                padding: '0.3rem 0.75rem',
                marginBottom: '0.85rem',
              }}>
                <Building2 size={14} style={{ color: '#2563EB' }} />
                <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-primary)' }}>
                  Recruiting Authorities & Ministries
                </span>
              </div>

              <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.025em', margin: '0 0 0.5rem 0' }}>
                Hiring Authorities Directory
              </h1>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>
                Explore certified government boards, ministries, autonomous bodies, and leading corporate enterprises publishing active recruitment circulars.
              </p>
            </div>

            {/* Total Count Badge */}
            <div style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              padding: '1rem 1.75rem',
              textAlign: 'center',
              minWidth: '150px',
            }}>
              <span style={{ display: 'block', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                {organizations.length}
              </span>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Listed Authorities
              </span>
            </div>
          </div>
        </div>

        {/* Directory Content */}
        {organizations.length === 0 ? (
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            padding: '4.5rem 2rem',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
          }}>
            <div style={{
              width: '3.5rem',
              height: '3.5rem',
              margin: '0 auto 1.25rem auto',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}>
              <Building2 size={26} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              No Organizations Available
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', maxWidth: '420px', margin: '0 auto 1.5rem auto', lineHeight: 1.5 }}>
              Authorities and recruiting boards are being indexed. You can check all active circulars in the meantime.
            </p>
            <Link
              href="/circulars"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.65rem 1.5rem',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: '#FFFFFF',
                background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                textDecoration: 'none',
                borderRadius: '0px',
                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.28)',
              }}
            >
              <Briefcase size={14} /> Browse Circulars
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '1.25rem',
          }}>
            {organizations.map((org) => {
              const pill = getOrgTypePill(org.type || 'GOVERNMENT');
              const count = org._count?.jobs ?? 0;
              const hasActive = count > 0;

              return (
                <div
                  key={org.id}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
                    borderRadius: '0px',
                  }}
                  className="transition-all duration-200 hover:-translate-y-1 hover:border-slate-400 hover:shadow-lg"
                >
                  <div>
                    {/* Top Row: Type Pill & Verified Status */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1rem',
                    }}>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        background: pill.bg,
                        color: pill.text,
                        padding: '0.2rem 0.6rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}>
                        {pill.label}
                      </span>

                      {org.verified && (
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: '#2563EB',
                        }}>
                          <CheckCircle2 size={13} /> Verified
                        </span>
                      )}
                    </div>

                    {/* Org Icon & Title */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', marginBottom: '0.85rem' }}>
                      <div style={{
                        width: '2.75rem',
                        height: '2.75rem',
                        background: hasActive ? 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)' : '#F1F5F9',
                        color: hasActive ? '#FFFFFF' : '#64748B',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '0px',
                        fontWeight: 800,
                        fontSize: '0.9rem',
                        flexShrink: 0,
                      }}>
                        {org.name.slice(0, 2).toUpperCase()}
                      </div>

                      <div>
                        <h2 style={{
                          fontSize: '1.08rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)',
                          margin: '0 0 0.25rem 0',
                          letterSpacing: '-0.015em',
                          lineHeight: 1.3,
                        }}>
                          {org.name}
                        </h2>

                        {org.location && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            <MapPin size={12} style={{ color: '#2563EB' }} /> {org.location}
                          </div>
                        )}
                      </div>
                    </div>

                    <p style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                      margin: '0 0 1.25rem 0',
                    }}>
                      {org.description || 'Official recruiting board and department.'}
                    </p>
                  </div>

                  {/* Bottom Action Footer */}
                  <div style={{
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <span style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: hasActive ? '#2563EB' : '#94A3B8',
                    }}>
                      {count} Active {count === 1 ? 'Circular' : 'Circulars'}
                    </span>

                    <Link
                      href={`/circulars?organization=${org.slug}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        textDecoration: 'none',
                      }}
                      className="hover:text-blue-600"
                    >
                      View Notices <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}