'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Briefcase, User, Mail, Lock } from '@/components/common/Icons';
import { registerAction } from '@/actions/authActions';
import { Logo } from '@/utils/logo';

export default function RegisterPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<'USER' | 'PUBLISHER'>('USER');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    formData.set('role', selectedRole);

    const res = await registerAction(formData);
    setLoading(false);

    if (res.success) {
      router.push(res.redirectTo || '/user');
      router.refresh();
    } else {
      setError(res.error || 'Registration failed');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#F8FAFC',
        padding: '2.5rem 1.25rem',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          background: '#FFFFFF',
          border: '1px solid #E2E8F0',
          boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.05)',
          padding: '2.5rem 2rem',
        }}
      >
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Logo />
            </Link>
          </div>
          <h2
            style={{
              fontSize: '1.45rem',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.025em',
              margin: 0,
            }}
          >
            Create Your Account
          </h2>
          <p
            style={{
              color: '#64748B',
              fontSize: '0.86rem',
              marginTop: '0.4rem',
              lineHeight: 1.4,
            }}
          >
            Set up your profile to track circulars or post job vacancies
          </p>
        </div>

        {/* Role Switcher Tabs (Job Seeker / Publisher) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.35rem',
            background: '#F8FAFC',
            padding: '0.3rem',
            border: '1px solid #E2E8F0',
            marginBottom: '1.75rem',
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedRole('USER')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem',
              padding: '0.65rem 0.5rem',
              fontSize: '0.84rem',
              fontWeight: selectedRole === 'USER' ? 700 : 500,
              color: selectedRole === 'USER' ? '#FFFFFF' : '#64748B',
              background:
                selectedRole === 'USER'
                  ? 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)'
                  : 'transparent',
              border: 'none',
              borderRadius: '0px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            <User size={15} /> Job Seeker
          </button>

          <button
            type="button"
            onClick={() => setSelectedRole('PUBLISHER')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem',
              padding: '0.65rem 0.5rem',
              fontSize: '0.84rem',
              fontWeight: selectedRole === 'PUBLISHER' ? 700 : 500,
              color: selectedRole === 'PUBLISHER' ? '#FFFFFF' : '#64748B',
              background:
                selectedRole === 'PUBLISHER'
                  ? 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)'
                  : 'transparent',
              border: 'none',
              borderRadius: '0px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            <Briefcase size={15} /> Publisher
          </button>
        </div>

        {error && (
          <div
            style={{
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              padding: '0.75rem 1rem',
              fontSize: '0.825rem',
              color: '#DC2626',
              marginBottom: '1.25rem',
            }}
          >
            {error}
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div style={{ marginBottom: '1.2rem' }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: '#334155',
                marginBottom: '0.45rem',
              }}
            >
              Full Name
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  color: '#94A3B8',
                  display: 'flex',
                  pointerEvents: 'none',
                }}
              >
                <User size={16} />
              </span>
              <input
                type="text"
                name="name"
                required
                placeholder="Full Name"
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem 0.7rem 2.4rem',
                  border: '1px solid #CBD5E1',
                  fontSize: '0.875rem',
                  color: '#0F172A',
                  outline: 'none',
                  background: '#FFFFFF',
                  borderRadius: '0px',
                  transition: 'border-color 0.15s ease',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = '#CBD5E1')}
              />
            </div>
          </div>

          {/* Email Address */}
          <div style={{ marginBottom: '1.2rem' }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: '#334155',
                marginBottom: '0.45rem',
              }}
            >
              Email Address
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  color: '#94A3B8',
                  display: 'flex',
                  pointerEvents: 'none',
                }}
              >
                <Mail size={16} />
              </span>
              <input
                type="email"
                name="email"
                required
                placeholder="name@example.com"
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem 0.7rem 2.4rem',
                  border: '1px solid #CBD5E1',
                  fontSize: '0.875rem',
                  color: '#0F172A',
                  outline: 'none',
                  background: '#FFFFFF',
                  borderRadius: '0px',
                  transition: 'border-color 0.15s ease',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = '#CBD5E1')}
              />
            </div>
          </div>

          {/* Password with Eye Toggle */}
          <div style={{ marginBottom: '1.75rem' }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: '#334155',
                marginBottom: '0.45rem',
              }}
            >
              Password
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  color: '#94A3B8',
                  display: 'flex',
                  pointerEvents: 'none',
                }}
              >
                <Lock size={16} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                required
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '0.7rem 2.5rem 0.7rem 2.4rem',
                  border: '1px solid #CBD5E1',
                  fontSize: '0.875rem',
                  color: '#0F172A',
                  outline: 'none',
                  background: '#FFFFFF',
                  borderRadius: '0px',
                  transition: 'border-color 0.15s ease',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = '#CBD5E1')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '0.85rem',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#64748B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0,
                }}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '0.88rem',
              fontWeight: 600,
              color: '#FFFFFF',
              background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
              border: 'none',
              borderRadius: '0px',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.28)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.42)';
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 99, 235, 0.28)';
            }}
          >
            {loading
              ? 'Creating Account...'
              : `Sign Up as ${selectedRole === 'USER' ? 'Job Seeker' : 'Publisher'}`}
          </button>
        </form>

        <div
          style={{
            textAlign: 'center',
            marginTop: '1.75rem',
            fontSize: '0.85rem',
            color: '#64748B',
          }}
        >
          Already have an account?{' '}
          <Link
            href="/login"
            style={{
              color: '#2563EB',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}