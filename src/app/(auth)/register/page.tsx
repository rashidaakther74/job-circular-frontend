'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Briefcase, User, Mail, Lock } from '@/components/common/Icons';
import { Logo } from '@/utils/logo';
import { apiClient } from '@/lib/api-client';


type Step = 'FORM' | 'OTP';

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('FORM');
  const [selectedRole, setSelectedRole] = useState<'USER' | 'PUBLISHER'>('USER');
  const [showPassword, setShowPassword] = useState(false);

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');

  // UI States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Live Password Criteria Checker
  const passwordCriteria = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    specialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  };

  const isPasswordValid = Object.values(passwordCriteria).every(Boolean);

  // Step 1: Send Verification OTP before registration
  const handleInitiateRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!isPasswordValid) {
      setError('Please fulfill all password requirements before proceeding.');
      return;
    }

    setLoading(true);
    try {
      // Sends OTP to ensure the email is valid and reachable
      const res = await apiClient.forgotPassword(email.trim());
      setSuccess(res?.message || `A 6-digit verification code has been sent to ${email}`);
      setStep('OTP');
    } catch (err: any) {
      // Handles duplicate email or endpoint errors
      if (err?.message?.toLowerCase().includes('already exists') || err?.statusCode === 409) {
        setError('An account with this email address already exists. Please sign in instead.');
      } else {
        setError(err?.message || 'Unable to send verification code. Please check your email address.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP and Complete Registration
  const handleVerifyAndRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (otp.trim().length !== 6) {
      setError('Please enter a valid 6-digit OTP code.');
      return;
    }

    setLoading(true);
    try {
      // First verify the OTP
      await apiClient.verifyOtp(email.trim(), otp.trim());

      // If OTP is verified, register the user
      const registerRes = await apiClient.register(name.trim(), email.trim(), password);

      if (registerRes) {
        setSuccess('Account created successfully! Redirecting...');
        setTimeout(() => {
          router.push(selectedRole === 'PUBLISHER' ? '/publisher' : '/user');
          router.refresh();
        }, 1500);
      }
    } catch (err: any) {
      if (err?.message?.toLowerCase().includes('already exists') || err?.statusCode === 409) {
        setError('This email has already been registered. Please sign in.');
      } else {
        setError(err?.message || 'Verification failed. Please check the code or try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP handler
  const handleResendOtp = async () => {
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await apiClient.forgotPassword(email.trim());
      setSuccess('A new verification code has been resent to your email.');
    } catch (err: any) {
      setError(err?.message || 'Failed to resend code. Please try again.');
    } finally {
      setLoading(false);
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
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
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
          boxSizing: 'border-box',
        }}
      >
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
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
            {step === 'FORM' ? 'Create Your Account' : 'Verify Email Address'}
          </h2>
          <p
            style={{
              color: '#64748B',
              fontSize: '0.86rem',
              marginTop: '0.4rem',
              lineHeight: 1.4,
            }}
          >
            {step === 'FORM'
              ? 'Set up your profile to track circulars or post job vacancies'
              : `Enter the 6-digit security code sent to ${email}`}
          </p>
        </div>

        {/* Role Switcher Tabs */}
        {step === 'FORM' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.35rem',
              background: '#F8FAFC',
              padding: '0.3rem',
              border: '1px solid #E2E8F0',
              marginBottom: '1.5rem',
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
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <Briefcase size={15} /> Publisher
            </button>
          </div>
        )}

        {/* Status Alerts (Strictly English) */}
        {error && (
          <div
            style={{
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              padding: '0.75rem 1rem',
              fontSize: '0.825rem',
              color: '#DC2626',
              marginBottom: '1.25rem',
              borderRadius: '4px',
              lineHeight: 1.4,
            }}
          >
            {error}
          </div>
        )}

        {success && (
          <div
            style={{
              background: '#ECFDF5',
              border: '1px solid #A7F3D0',
              padding: '0.75rem 1rem',
              fontSize: '0.825rem',
              color: '#059669',
              marginBottom: '1.25rem',
              borderRadius: '4px',
              lineHeight: 1.4,
            }}
          >
            {success}
          </div>
        )}

        {/* STEP 1: Registration Form with Interactive Checklist */}
        {step === 'FORM' && (
          <form onSubmit={handleInitiateRegister}>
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
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  style={{
                    width: '100%',
                    padding: '0.7rem 0.85rem 0.7rem 2.4rem',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.875rem',
                    color: '#0F172A',
                    outline: 'none',
                    background: '#FFFFFF',
                    boxSizing: 'border-box',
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
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  style={{
                    width: '100%',
                    padding: '0.7rem 0.85rem 0.7rem 2.4rem',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.875rem',
                    color: '#0F172A',
                    outline: 'none',
                    background: '#FFFFFF',
                    boxSizing: 'border-box',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                  onBlur={(e) => (e.target.style.borderColor = '#CBD5E1')}
                />
              </div>
            </div>

            {/* Password with Eye Toggle */}
            <div style={{ marginBottom: '0.75rem' }}>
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
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    padding: '0.7rem 2.5rem 0.7rem 2.4rem',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.875rem',
                    color: '#0F172A',
                    outline: 'none',
                    background: '#FFFFFF',
                    boxSizing: 'border-box',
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
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Standard Interactive Password Requirements Checklist */}
            <div
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                padding: '0.75rem 0.85rem',
                fontSize: '0.75rem',
                marginBottom: '1.5rem',
                lineHeight: 1.6,
              }}
            >
              <div style={{ fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>
                Password Must Contain:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
                <span style={{ color: passwordCriteria.length ? '#16A34A' : '#94A3B8', fontWeight: 500 }}>
                  {passwordCriteria.length ? '✓' : '○'} At least 8 characters
                </span>
                <span style={{ color: passwordCriteria.uppercase ? '#16A34A' : '#94A3B8', fontWeight: 500 }}>
                  {passwordCriteria.uppercase ? '✓' : '○'} One uppercase (A-Z)
                </span>
                <span style={{ color: passwordCriteria.lowercase ? '#16A34A' : '#94A3B8', fontWeight: 500 }}>
                  {passwordCriteria.lowercase ? '✓' : '○'} One lowercase (a-z)
                </span>
                <span style={{ color: passwordCriteria.number ? '#16A34A' : '#94A3B8', fontWeight: 500 }}>
                  {passwordCriteria.number ? '✓' : '○'} One number (0-9)
                </span>
                <span
                  style={{
                    color: passwordCriteria.specialChar ? '#16A34A' : '#94A3B8',
                    fontWeight: 500,
                    gridColumn: 'span 2',
                  }}
                >
                  {passwordCriteria.specialChar ? '✓' : '○'} One special character (!@#$%^&*)
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !isPasswordValid}
              style={{
                width: '100%',
                padding: '0.75rem',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: '#FFFFFF',
                background:
                  !loading && isPasswordValid
                    ? 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)'
                    : '#94A3B8',
                border: 'none',
                cursor: loading || !isPasswordValid ? 'not-allowed' : 'pointer',
                boxShadow: isPasswordValid ? '0 4px 14px rgba(37, 99, 235, 0.28)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              {loading ? 'Sending Verification Code...' : 'Continue with Email Verification'}
            </button>
          </form>
        )}

        {/* STEP 2: OTP Verification & Finalizing Account Creation */}
        {step === 'OTP' && (
          <form onSubmit={handleVerifyAndRegister}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: '#334155',
                  marginBottom: '0.45rem',
                }}
              >
                6-Digit Security Code
              </label>
              <input
                type="text"
                maxLength={6}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #CBD5E1',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  letterSpacing: '6px',
                  color: '#0F172A',
                  outline: 'none',
                  background: '#FFFFFF',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = '#CBD5E1')}
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.78rem',
                  color: '#64748B',
                  marginTop: '0.6rem',
                }}
              >
                <span>Valid for 10 minutes</span>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={loading}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#2563EB',
                    fontWeight: 600,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Resend Code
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
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.28)',
                marginBottom: '0.75rem',
                transition: 'all 0.2s ease',
              }}
            >
              {loading
                ? 'Creating Account...'
                : `Confirm & Register as ${selectedRole === 'USER' ? 'Job Seeker' : 'Publisher'}`}
            </button>

            <button
              type="button"
              onClick={() => {
                setStep('FORM');
                setError('');
                setSuccess('');
              }}
              style={{
                width: '100%',
                padding: '0.65rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: '#64748B',
                background: 'transparent',
                border: '1px solid #E2E8F0',
                cursor: 'pointer',
              }}
            >
              Back to Form
            </button>
          </form>
        )}

        {/* Footer */}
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