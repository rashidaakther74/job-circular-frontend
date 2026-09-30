import { User, Mail, Phone, MapPin, GraduationCap, Award, ShieldCheck } from '@/components/common/Icons';
import { getCurrentUser, getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';
import { redirect } from 'next/navigation';

export const revalidate = 0;

export default async function UserProfilePage() {
  const token = await getAccessToken();
  const sessionUser = await getCurrentUser();

  if (!token || !sessionUser) {
    redirect('/login?redirect=/user/profile');
  }

  const profileRes = await apiClient.getProfile(token).catch(() => ({ data: sessionUser }));
  const user = profileRes.data || sessionUser;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.35rem' }}>
          Candidate Profile & Credentials
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Manage your personal information and educational background for quick reference during form submissions.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 340px',
        gap: '2rem',
        alignItems: 'start',
      }} className="profile-grid">
        {/* Profile Details Form */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', color: '#10B981' }}>
            Personal Information
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" defaultValue={user.name} />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" defaultValue={user.email} readOnly style={{ opacity: 0.8 }} />
            </div>

            <div className="form-group">
              <label className="form-label">Account Role</label>
              <input type="text" className="form-input" defaultValue={user.role} readOnly style={{ opacity: 0.8 }} />
            </div>

            <div className="form-group">
              <label className="form-label">Account Status</label>
              <input type="text" className="form-input" defaultValue={'isActive' in user && user.isActive === false ? 'Inactive' : 'Active & Verified'} readOnly style={{ opacity: 0.8 }} />
            </div>
          </div>

          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2rem 0 1.25rem 0', color: '#10B981' }}>
            Academic Credentials (BPSC / Bank Standard)
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Highest Degree</label>
              <input type="text" className="form-input" defaultValue="B.Sc. in Computer Science & Engineering" />
            </div>

            <div className="form-group">
              <label className="form-label">University / Institute</label>
              <input type="text" className="form-input" defaultValue="University of Dhaka" />
            </div>

            <div className="form-group">
              <label className="form-label">CGPA / Division</label>
              <input type="text" className="form-input" defaultValue="3.78 / 4.00" />
            </div>

            <div className="form-group">
              <label className="form-label">Passing Year</label>
              <input type="text" className="form-input" defaultValue="2022" />
            </div>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <button type="button" className="btn btn-primary btn-lg">
              Save Profile Details
            </button>
          </div>
        </div>

        {/* Quick Identity Card */}
        <div className="glass-card" style={{ padding: '1.75rem', textAlign: 'center' }}>
          <div style={{
            width: '5rem',
            height: '5rem',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #10B981 0%, #6366F1 100%)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: 800,
            margin: '0 auto 1rem auto',
          }}>
            {user.name?.[0] || 'U'}
          </div>

          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.2rem' }}>
            {user.name}
          </h3>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            {user.email}
          </div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: 'rgba(16, 185, 129, 0.1)',
            color: '#10B981',
            padding: '0.35rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '1.5rem',
          }}>
            <ShieldCheck size={14} /> Verified Candidate Account
          </div>

          <div style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '1rem',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            textAlign: 'left',
            lineHeight: 1.6,
          }}>
            <strong>Tip:</strong> Keep your academic records up to date to quickly copy details into Teletalk, BPSC, and bank job online application forms.
          </div>
        </div>
      </div>
    </div>
  );
}
