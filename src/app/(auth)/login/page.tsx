'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Briefcase, Shield, User, Sparkles, ArrowRight, Lock, Mail } from '@/components/common/Icons';
import { loginAction, quickDemoLoginAction } from '@/actions/authActions';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/';

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDemoLogin = async (role: 'ADMIN' | 'PUBLISHER' | 'USER') => {
    setLoading(true);
    setError('');
    const res = await quickDemoLoginAction(role);
    setLoading(false);
    if (res.success) {
      router.push(res.redirectTo || '/');
      router.refresh();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    formData.append('redirectTo', redirectTo);

    const res = await loginAction(formData);
    setLoading(false);

    if (res.success) {
      router.push(res.redirectTo || '/');
      router.refresh();
    } else {
      setError(res.error || 'Login failed');
    }
  };

  return (
    <div className="glass-card animate-fade-in" style={{
      width: '100%',
      maxWidth: '480px',
      padding: '2.5rem',
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-strong)',
    }}>
      {/* Brand header */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <Link href="/" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.6rem',
          marginBottom: '1rem',
          textDecoration: 'none',
        }}>
          <div style={{
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
          }}>
            <Briefcase size={20} />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, color: '#FFFFFF' }}>
            CareerPulse
          </span>
        </Link>

        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.35rem' }}>
          Welcome Back
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Sign in to access your Candidate Application Diary or Publisher Portal.
        </p>
      </div>

      {/* 1-Click Instant Demo Login Cards */}
      <div style={{
        background: 'rgba(16, 185, 129, 0.08)',
        border: '1px solid rgba(16, 185, 129, 0.25)',
        borderRadius: 'var(--radius-md)',
        padding: '1rem',
        marginBottom: '1.75rem',
      }}>
        <div style={{
          fontSize: '0.75rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          color: '#10B981',
          letterSpacing: '0.05em',
          marginBottom: '0.65rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
        }}>
          <Sparkles size={13} /> 1-Click Instant Demo Access
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={() => handleDemoLogin('USER')}
            disabled={loading}
            className="btn btn-outline btn-sm"
            style={{ fontSize: '0.775rem', padding: '0.5rem 0.25rem', flexDirection: 'column', gap: '0.2rem' }}
          >
            <User size={15} color="#10B981" />
            <span>Job Seeker</span>
          </button>

          <button
            type="button"
            onClick={() => handleDemoLogin('PUBLISHER')}
            disabled={loading}
            className="btn btn-outline btn-sm"
            style={{ fontSize: '0.775rem', padding: '0.5rem 0.25rem', flexDirection: 'column', gap: '0.2rem' }}
          >
            <Briefcase size={15} color="#818CF8" />
            <span>Publisher</span>
          </button>

          <button
            type="button"
            onClick={() => handleDemoLogin('ADMIN')}
            disabled={loading}
            className="btn btn-outline btn-sm"
            style={{ fontSize: '0.775rem', padding: '0.5rem 0.25rem', flexDirection: 'column', gap: '0.2rem' }}
          >
            <Shield size={15} color="#F59E0B" />
            <span>Admin</span>
          </button>
        </div>
      </div>

      {error && (
        <div style={{
          background: 'rgba(244, 63, 94, 0.1)',
          border: '1px solid rgba(244, 63, 94, 0.3)',
          borderRadius: 'var(--radius-md)',
          padding: '0.75rem 1rem',
          fontSize: '0.85rem',
          color: '#FB7185',
          marginBottom: '1.25rem',
        }}>
          {error}
        </div>
      )}

      {/* Regular Login Form */}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div style={{ position: 'relative' }}>
            <input
              type="email"
              name="email"
              required
              placeholder="seeker@careerpulse.com"
              defaultValue="seeker@careerpulse.com"
              className="form-input"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <div style={{ position: 'relative' }}>
            <input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              defaultValue="seeker123"
              className="form-input"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary btn-lg"
          style={{ width: '100%', marginTop: '0.75rem' }}
        >
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>
      </form>

      <div style={{
        textAlign: 'center',
        marginTop: '1.5rem',
        fontSize: '0.875rem',
        color: 'var(--text-secondary)',
      }}>
        Don't have an account?{' '}
        <Link href="/register" style={{ color: '#10B981', fontWeight: 600 }}>
          Create Candidate Account
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1.5rem',
    }}>
      <Suspense fallback={<div style={{ color: 'var(--text-secondary)' }}>Loading login...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
