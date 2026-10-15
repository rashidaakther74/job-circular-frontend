'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, RefreshCw, CheckCircle2 } from '@/components/common/Icons';
import { Logo } from '@/utils/logo';
import { apiClient } from '@/lib/api-client';

type Step = 'EMAIL' | 'OTP' | 'NEW_PASSWORD' | 'SUCCESS';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>('EMAIL');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Live Password Criteria Checker
  const passwordCriteria = {
    length: newPassword.length >= 8,
    uppercase: /[A-Z]/.test(newPassword),
    lowercase: /[a-z]/.test(newPassword),
    number: /[0-9]/.test(newPassword),
    specialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(newPassword),
  };

  const isPasswordValid = Object.values(passwordCriteria).every(Boolean);

  // Step 1: Request OTP
  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await apiClient.forgotPassword(email.trim());
      setSuccess(res?.message || `A 6-digit verification code has been sent to ${email}`);
      setStep('OTP');
    } catch (err: any) {
      if (err?.message?.toLowerCase().includes('not found') || err?.statusCode === 404) {
        setError('No account found with this email address.');
      } else {
        setError(err?.message || 'Unable to send verification code. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (otp.trim().length !== 6) {
      setError('Please enter a valid 6-digit OTP code.');
      return;
    }

    setLoading(true);
    try {
      await apiClient.verifyOtp(email.trim(), otp.trim());
      setSuccess('OTP verified successfully! Please set your new password.');
      setStep('NEW_PASSWORD');
    } catch (err: any) {
      if (err?.message?.toLowerCase().includes('attempt')) {
        setError(err?.message || 'Invalid or expired OTP. Please request a new code.');
        setStep('EMAIL');
      } else {
        setError(err?.message || 'Invalid or expired OTP. Please check the code or try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!isPasswordValid) {
      setError('Please ensure your password meets all the complexity requirements below.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await apiClient.resetPassword(email.trim(), otp.trim(), newPassword);
      setSuccess(res?.message || 'Password reset successfully!');
      setStep('SUCCESS');
    } catch (err: any) {
      setError(err?.message || 'Failed to reset password. Please start over or try again.');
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

  // Reset flow
  const handleResetFlow = () => {
    setStep('EMAIL');
    setEmail('');
    setOtp('');
    setNewPassword('');
    setConfirmPassword('');
    setError('');
    setSuccess('');
  };

  const stepLabels = {
    EMAIL: { num: 1, label: 'Enter Email' },
    OTP: { num: 2, label: 'Verify OTP' },
    NEW_PASSWORD: { num: 3, label: 'New Password' },
    SUCCESS: { num: 4, label: 'Complete' },
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-subtle)',
        padding: '2.5rem 1.25rem',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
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
              color: 'var(--text-primary)',
              letterSpacing: '-0.025em',
              margin: 0,
            }}
          >
            {step === 'EMAIL' ? 'Forgot Password' : step === 'OTP' ? 'Verify Email' : step === 'NEW_PASSWORD' ? 'Create New Password' : 'Password Reset Complete'}
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.86rem',
              marginTop: '0.4rem',
              lineHeight: 1.4,
            }}
          >
            {step === 'EMAIL'
              ? 'Enter your email to receive a 6-digit security code'
              : step === 'OTP'
              ? `Enter the 6-digit security code sent to ${email}`
              : step === 'NEW_PASSWORD'
              ? 'Your new password must be different from previous passwords'
              : 'Your password has been successfully reset'}
          </p>
        </div>

        {/* Step Progress Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.75rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {Object.entries(stepLabels).map(([key, value], index) => {
            const isActive = ['EMAIL', 'OTP', 'NEW_PASSWORD', 'SUCCESS'].indexOf(key) <= ['EMAIL', 'OTP', 'NEW_PASSWORD', 'SUCCESS'].indexOf(step);
            const isCurrent = key === step;
            const isLast = index === 3;
            return (
              <React.Fragment key={key}>
                <span
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.35rem',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      backgroundColor: isActive ? '#2563EB' : '#F1F5F9',
                      color: isActive ? '#FFFFFF' : '#94A3B8',
                      border: isCurrent && !isActive ? '2px solid #2563EB' : 'none',
                      boxShadow: isCurrent && isActive ? '0 0 0 3px rgba(37, 99, 235, 0.2)' : 'none',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {isActive && step !== 'EMAIL' && key !== 'EMAIL' && stepLabels[key as keyof typeof stepLabels].num <= stepLabels[step].num ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      value.num
                    )}
                  </span>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: isActive ? '#2563EB' : '#94A3B8',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {value.label}
                  </span>
                </span>
                {!isLast && (
                  <span
                    style={{
                      height: '2px',
                      flex: 1,
                      backgroundColor: ['EMAIL', 'OTP', 'NEW_PASSWORD'].indexOf(step) > index ? '#2563EB' : '#E2E8F0',
                      margin: '0 0.5rem',
                      transition: 'background-color 0.3s ease',
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Status Alerts */}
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

        {/* STEP 1: Email Input */}
        {step === 'EMAIL' && (
          <form onSubmit={handleRequestOtp}>
            <div style={{ marginBottom: '1.5rem' }}>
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
                    boxSizing: 'border-box',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                  onBlur={(e) => (e.target.style.borderColor = '#CBD5E1')}
                />
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.4rem' }}>
                We'll send a 6-digit security code to this email address.
              </span>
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
                transition: 'all 0.2s ease',
              }}
            >
              {loading ? 'Sending Code...' : 'Send Security Code'}
            </button>
          </form>
        )}

        {/* STEP 2: OTP Verification */}
        {step === 'OTP' && (
          <form onSubmit={handleVerifyOtp}>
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
                  border: '1px solid var(--border-strong)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  letterSpacing: '6px',
                  color: 'var(--text-primary)',
                  outline: 'none',
                  background: 'var(--bg-card)',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = '#CBD5E1')}
                autoComplete="one-time-code"
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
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
                    cursor: loading ? 'not-allowed' : 'pointer',
                    padding: 0,
                    opacity: loading ? 0.6 : 1,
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
              {loading ? 'Verifying Code...' : 'Verify & Continue'}
            </button>

            <button
              type="button"
              onClick={() => setStep('EMAIL')}
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.65rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                background: 'transparent',
                border: '1px solid var(--border-subtle)',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              <RefreshCw size={14} style={{ display: 'inline-block', marginRight: '0.35rem', verticalAlign: 'middle' }} />
              Back to Email
            </button>
          </form>
        )}

        {/* STEP 3: New Password */}
        {step === 'NEW_PASSWORD' && (
          <form onSubmit={handleResetPassword}>
            <div style={{ marginBottom: '1rem' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  marginBottom: '0.45rem',
                }}
              >
                New Password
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
                  <Lock size={16} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter strong password"
                  style={{
                    width: '100%',
                    padding: '0.7rem 2.5rem 0.7rem 2.4rem',
                    border: '1px solid var(--border-strong)',
                    fontSize: '0.875rem',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    background: 'var(--bg-card)',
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
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  marginBottom: '0.45rem',
                }}
              >
                Confirm New Password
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
                  <Lock size={16} />
                </span>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  style={{
                    width: '100%',
                    padding: '0.7rem 2.5rem 0.7rem 2.4rem',
                    border: '1px solid var(--border-strong)',
                    fontSize: '0.875rem',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    background: 'var(--bg-card)',
                    boxSizing: 'border-box',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                  onBlur={(e) => (e.target.style.borderColor = '#CBD5E1')}
                />
              </div>
            </div>

            {/* Password Requirements Checklist */}
            <div
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                padding: '0.75rem 0.85rem',
                fontSize: '0.75rem',
                marginBottom: '1.5rem',
                lineHeight: 1.6,
              }}
            >
              <div style={{ fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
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
                marginBottom: '0.75rem',
              }}
            >
              {loading ? 'Resetting Password...' : 'Reset Password'}
            </button>

            <button
              type="button"
              onClick={() => setStep('OTP')}
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.65rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                background: 'transparent',
                border: '1px solid var(--border-subtle)',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              <RefreshCw size={14} style={{ display: 'inline-block', marginRight: '0.35rem', verticalAlign: 'middle' }} />
              Back to OTP
            </button>
          </form>
        )}

        {/* STEP 4: Success */}
        {step === 'SUCCESS' && (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                backgroundColor: '#DCFCE7',
                color: '#16A34A',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 'bold',
                margin: '0 auto 1.25rem auto',
              }}
            >
              <CheckCircle2 size={28} />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>
              Password Reset Complete!
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 1.5rem 0' }}>
              Your account password has been updated successfully. You can now sign in with your new password.
            </p>
            <Link
              href="/login"
              style={{
                display: 'inline-block',
                padding: '0.75rem 2rem',
                background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                color: '#FFFFFF',
                borderRadius: '4px',
                fontSize: '0.88rem',
                fontWeight: 600,
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.28)',
                transition: 'all 0.2s ease',
              }}
            >
              Sign In Now
            </Link>
            <p style={{ marginTop: '1.25rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Or <button onClick={handleResetFlow} style={{ background: 'none', border: 'none', color: '#2563EB', fontWeight: 600, cursor: 'pointer', padding: 0, fontSize: '0.8rem' }}>Reset Another Password</button>
            </p>
          </div>
        )}

        {/* Footer */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '1.75rem',
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
          }}
        >
          Remember your password?{' '}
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