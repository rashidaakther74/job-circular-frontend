import Link from 'next/link';
import {
  Building2,
  ShieldCheck,
  ArrowRight,
  MapPin,
  Globe,
  Briefcase
} from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';

export const revalidate = 0;

// Dynamic badge helper: detects type by org attributes and keywords (e.g. BRAC, Bank, Ministry)
function getOrgTypePill(org: { type?: string; name?: string }) {
  const typeStr = (org.type || '').toUpperCase();
  const nameStr = (org.name || '').toLowerCase();

  const isBank = typeStr.includes('BANK') || nameStr.includes('bank');
  const isPrivateOrNgo =
    typeStr.includes('PRIVATE') ||
    typeStr.includes('NGO') ||
    typeStr.includes('CORPORATE') ||
    nameStr.includes('brac') ||
    nameStr.includes('pran') ||
    nameStr.includes('walton') ||
    nameStr.includes('square') ||
    nameStr.includes('brain station');

  if (isPrivateOrNgo) {
    return {
      label: 'Private / NGO Body',
      bg: '#F8FAFC',
      text: '#475569',
      border: '#E2E8F0'
    };
  }

  if (isBank) {
    return {
      label: 'Autonomous / State Bank',
      bg: '#F0FDF4',
      text: '#15803D',
      border: '#DCFCE7'
    };
  }

  return {
    label: 'Govt Ministry / Dept',
    bg: '#EFF6FF',
    text: '#1D4ED8',
    border: '#DBEAFE'
  };
}

export default async function OrganizationsPage() {
  const res = await apiClient.getOrganizations({ limit: 60 }).catch(() => ({ data: [] }));
  const organizations = res.data || [];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '2rem 0 5rem 0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.25rem' }}>

        {/* Directory Header Section */}
        <div style={{
          background: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '16px',
          padding: '2.25rem 2rem',
          marginBottom: '2rem',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
            <div style={{ maxWidth: '680px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: '#EFF6FF',
                border: '1px solid #DBEAFE',
                padding: '0.35rem 0.85rem',
                borderRadius: '9999px',
                marginBottom: '0.85rem',
              }}>
                <Building2 size={14} style={{ color: '#2563EB' }} />
                <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#1D4ED8' }}>
                  Recruiting Authorities & Ministries
                </span>
              </div>

              <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.025em', margin: '0 0 0.5rem 0' }}>
                Hiring Authorities Directory
              </h1>

              <p style={{ color: '#64748B', fontSize: '0.92rem', lineHeight: 1.55, margin: 0 }}>
                Explore certified government boards, ministries, autonomous bodies, and leading corporate enterprises publishing active recruitment circulars.
              </p>
            </div>

            {/* Total Count Badge */}
            <div style={{
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              borderRadius: '12px',
              padding: '1.25rem 2rem',
              textAlign: 'center',
              minWidth: '150px',
            }}>
              <span style={{ display: 'block', fontSize: '2rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
                {organizations.length}
              </span>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Listed Authorities
              </span>
            </div>
          </div>
        </div>

        {/* Directory Content Grid */}
        {organizations.length === 0 ? (
          <div style={{
            background: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            padding: '4.5rem 2rem',
            textAlign: 'center',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
          }}>
            <div style={{
              width: '3.5rem',
              height: '3.5rem',
              margin: '0 auto 1.25rem auto',
              background: '#EFF6FF',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#2563EB',
            }}>
              <Building2 size={26} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.4rem' }}>
              No Organizations Available
            </h3>
            <p style={{ color: '#64748B', fontSize: '0.875rem', maxWidth: '420px', margin: '0 auto 1.5rem auto', lineHeight: 1.5 }}>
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
                background: '#2563EB',
                textDecoration: 'none',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)',
              }}
            >
              <Briefcase size={14} /> Browse Circulars
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '1.5rem',
          }}>
            {organizations.map((org: any) => {
              const pill = getOrgTypePill(org);
              const count = org._count?.jobs ?? 0;
              const hasActive = count > 0;

              return (
                <div
                  key={org.id}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                    minHeight: '230px'
                  }}
                  className="transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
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
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        background: pill.bg,
                        color: pill.text,
                        border: `1px solid ${pill.border}`,
                        borderRadius: '9999px',
                        padding: '0.25rem 0.75rem',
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
                          color: '#059669',
                          background: '#ECFDF5',
                          border: '1px solid #A7F3D0',
                          borderRadius: '9999px',
                          padding: '0.2rem 0.6rem',
                        }}>
                          <ShieldCheck size={13} /> Verified
                        </span>
                      )}
                    </div>

                    {/* Org Icon & Title */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
                      <div style={{
                        width: '2.85rem',
                        height: '2.85rem',
                        background: hasActive ? '#EFF6FF' : '#F8FAFC',
                        color: hasActive ? '#2563EB' : '#64748B',
                        border: `1px solid ${hasActive ? '#DBEAFE' : '#E2E8F0'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '10px',
                        fontWeight: 800,
                        fontSize: '0.95rem',
                        flexShrink: 0,
                      }}>
                        {org.name.slice(0, 2).toUpperCase()}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <h2 style={{
                          fontSize: '1.05rem',
                          fontWeight: 800,
                          color: '#0F172A',
                          margin: 0,
                          letterSpacing: '-0.015em',
                          lineHeight: 1.35,
                        }}>
                          {org.name}
                        </h2>

                        {org.location && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: '#64748B', marginTop: '0.25rem' }}>
                            <MapPin size={12} style={{ color: '#2563EB' }} /> {org.location}
                          </div>
                        )}
                      </div>
                    </div>

                    <p style={{
                      fontSize: '0.84rem',
                      color: '#64748B',
                      lineHeight: 1.5,
                      margin: '0 0 1rem 0',
                    }}>
                      {org.description || 'Official recruiting board and department.'}
                    </p>
                  </div>

                  {/* Bottom Action Footer */}
                  <div style={{
                    borderTop: '1px solid #F1F5F9',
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
                        gap: '0.35rem',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        color: '#2563EB',
                        textDecoration: 'none',
                      }}
                      className="hover:underline"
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