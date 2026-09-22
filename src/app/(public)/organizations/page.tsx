import Link from 'next/link';
import { Building2, ShieldCheck, ExternalLink, ArrowRight, MapPin, Globe } from '@/components/common/Icons';
import { INITIAL_ORGANIZATIONS, getAllCirculars } from '@/lib/data-store';
import { getOrgTypeBadge } from '@/lib/utils';

export default async function OrganizationsPage() {
  const circulars = await getAllCirculars();

  return (
    <div style={{ padding: '3.5rem 0 5rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3.5rem auto' }}>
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
            <Building2 size={16} /> Recruiting Authorities
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            Government & Corporate Organizations
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Browse job notices published by ministries, directorates, state-owned banks, autonomous bodies, and leading private enterprises.
          </p>
        </div>

        <div className="grid-responsive">
          {INITIAL_ORGANIZATIONS.map((org) => {
            const orgBadge = getOrgTypeBadge(org.type);
            const orgCirculars = circulars.filter((c) => c.organization.id === org.id);
            const vacancies = orgCirculars.reduce((sum, c) => sum + c.vacancies, 0);

            return (
              <div
                key={org.id}
                className="glass-card-interactive"
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span className={`badge ${orgBadge.className}`}>
                      {orgBadge.label}
                    </span>
                    {org.verified && (
                      <span className="badge badge-govt" style={{ fontSize: '0.75rem' }}>
                        <ShieldCheck size={13} /> Verified
                      </span>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{
                      width: '3rem',
                      height: '3rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#10B981',
                      border: '1px solid var(--border-subtle)',
                    }}>
                      <Building2 size={24} />
                    </div>
                    <div>
                      <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                        {org.name}
                      </h2>
                      {org.location && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          <MapPin size={12} /> {org.location}
                        </div>
                      )}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {org.description}
                  </p>
                </div>

                <div>
                  {org.website && (
                    <div style={{ marginBottom: '1rem' }}>
                      <a
                        href={org.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '0.825rem',
                          color: 'var(--text-muted)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        <Globe size={13} /> {org.website.replace('https://', '').replace('http://', '')}
                      </a>
                    </div>
                  )}

                  <div style={{
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <span style={{ fontSize: '0.85rem', color: '#10B981', fontWeight: 700 }}>
                      {orgCirculars.length} Active Circular{orgCirculars.length === 1 ? '' : 's'}
                    </span>

                    <Link
                      href={`/circulars?q=${encodeURIComponent(org.name)}`}
                      className="btn btn-ghost btn-sm"
                      style={{ color: '#10B981', fontWeight: 600, gap: '0.25rem' }}
                    >
                      View Notices <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
