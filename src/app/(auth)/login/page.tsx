'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Briefcase, User, Mail, Lock } from '@/components/common/Icons';
import { loginAction } from '@/actions/authActions';
import { Logo } from '@/utils/logo';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/';

  const [selectedRole, setSelectedRole] = useState<'USER' | 'PUBLISHER'>('USER');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);
    formData.append('role', selectedRole);
    formData.append('redirectTo', redirectTo);

    const res = await loginAction(formData);
    setLoading(false);

    if (res.success) {
      router.push(res.redirectTo || '/');
      router.refresh();
    } else {
      setError(res.error || 'Invalid email or password');
    }
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '440px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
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

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.86rem',
            marginTop: '0.4rem',
            lineHeight: 1.4,
          }}
        >
          Sign in to access your Candidate Application Diary or Publisher Portal
        </p>
      </div>

      {/* Role Switcher Tabs (Job Seeker / Publisher) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.35rem',
          background: 'var(--bg-subtle)',
          padding: '0.3rem',
          border: '1px solid var(--border-subtle)',
          marginBottom: '1.75rem',
        }}
      >
        <button
          type="button"
          onClick={() => {
            setSelectedRole('USER');
            setError('');
          }}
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
          onClick={() => {
            setSelectedRole('PUBLISHER');
            setError('');
          }}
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

      {/* Main Login Form */}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1.25rem' }}>
          <label
            style={{
              display: 'block',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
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
                color: 'var(--text-muted)',
                display: 'flex',
                pointerEvents: 'none',
              }}
            >
              <Mail size={16} />
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              style={{
                width: '100%',
                padding: '0.7rem 0.85rem 0.7rem 2.4rem',
                border: '1px solid var(--border-strong)',
                fontSize: '0.875rem',
                color: 'var(--text-primary)',
                outline: 'none',
                background: 'var(--bg-card)',
                borderRadius: '0px',
                transition: 'border-color 0.15s ease',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
              onBlur={(e) => (e.target.style.borderColor = '#CBD5E1')}
            />
          </div>
        </div>

        <div style={{ marginBottom: '1.75rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.45rem',
            }}
          >
            <label
              style={{
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
              }}
            >
              Password
            </label>
            <Link
              href="/forgot-password"
              style={{
                fontSize: '0.78rem',
                color: '#2563EB',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              Forgot password?
            </Link>
          </div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <span
              style={{
                position: 'absolute',
                left: '0.9rem',
                color: 'var(--text-muted)',
                display: 'flex',
                pointerEvents: 'none',
              }}
            >
              <Lock size={16} />
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%',
                padding: '0.7rem 2.5rem 0.7rem 2.4rem',
                border: '1px solid var(--border-strong)',
                fontSize: '0.875rem',
                color: 'var(--text-primary)',
                outline: 'none',
                background: 'var(--bg-card)',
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
                color: 'var(--text-secondary)',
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
            ? 'Signing in...'
            : `Sign In as ${selectedRole === 'USER' ? 'Job Seeker' : 'Publisher'}`}
        </button>
      </form>

      <div
        style={{
          textAlign: 'center',
          marginTop: '1.75rem',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
        }}
      >
        Don't have an account?{' '}
        <Link
          href="/register"
          style={{
            color: '#2563EB',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Create an Account
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-subtle)',
        padding: '2rem 1.25rem',
      }}
    >
      <Suspense fallback={<div style={{ color: 'var(--text-secondary)' }}>Loading...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}