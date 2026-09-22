import { Building2, ShieldCheck, Globe, MapPin } from '@/components/common/Icons';
import { INITIAL_ORGANIZATIONS, getAllCirculars } from '@/lib/data-store';
import { getOrgTypeBadge } from '@/lib/utils';

export default async function AdminOrganizationsPage() {
  const circulars = await getAllCirculars();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '1.5rem',
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.35rem' }}>
            Recruiting Authorities & Ministries
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Manage verified appointing bodies and public portal links.
          </p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '0.75rem 1rem' }}>Organization Name</th>
              <th style={{ padding: '0.75rem 1rem' }}>Sector</th>
              <th style={{ padding: '0.75rem 1rem' }}>Location</th>
              <th style={{ padding: '0.75rem 1rem' }}>Website</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Active Circulars</th>
            </tr>
          </thead>
          <tbody>
            {INITIAL_ORGANIZATIONS.map((org) => {
              const count = circulars.filter((c) => c.organization.id === org.id).length;
              const orgBadge = getOrgTypeBadge(org.type);
              return (
                <tr key={org.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Building2 size={16} color="#10B981" />
                      {org.name}
                      {org.verified && <ShieldCheck size={14} color="#10B981" />}
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge ${orgBadge.className}`}>
                      {orgBadge.label}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>
                    {org.location || 'Dhaka'}
                  </td>
                  <td style={{ padding: '1rem', color: '#10B981' }}>
                    {org.website || 'N/A'}
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 700, color: '#10B981' }}>
                    {count}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
