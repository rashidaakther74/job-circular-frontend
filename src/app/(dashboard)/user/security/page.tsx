'use client';

import { apiClient } from '@/lib/api-client';
import React, { useState } from 'react';

type Step = 'REQUEST_OTP' | 'VERIFY_OTP' | 'RESET_PASSWORD' | 'SUCCESS';

export default function SecurityClientPage() {
    const [step, setStep] = useState<Step>('REQUEST_OTP');
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [resetToken, setResetToken] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    // ব্যাকএন্ডের রুলস অনুযায়ী লাইভ পাসওয়ার্ড ভ্যালিডেশন
    const passwordCriteria = {
        length: newPassword.length >= 8,
        uppercase: /[A-Z]/.test(newPassword),
        lowercase: /[a-z]/.test(newPassword),
        number: /[0-9]/.test(newPassword),
        specialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(newPassword),
    };

    const isPasswordValid = Object.values(passwordCriteria).every(Boolean);

    // ১. ওটিপি পাঠানোর জন্য রিকোয়েস্ট (/auth/forgot-password)
    const handleRequestOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccessMsg(null);
        setResetToken('');
        setLoading(true);

        try {
            const res = await apiClient.forgotPassword(email.trim());
            setSuccessMsg(res?.message || 'A 6-digit verification code has been sent to your email.');
            setStep('VERIFY_OTP');
        } catch (err: any) {
            setError(err?.message || 'Failed to send OTP. Please check your email address.');
        } finally {
            setLoading(false);
        }
    };

    // ২. ওটিপি ভেরিফাই করার রিকোয়েস্ট (/auth/verify-otp)
    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccessMsg(null);

        if (otp.trim().length !== 6) {
            setError('Please enter a valid 6-digit OTP code.');
            return;
        }

        setLoading(true);
        try {
            const res: any = await apiClient.verifyOtp(email.trim(), otp.trim());
            const token = res?.data?.resetToken || res?.resetToken || res?.data?.registrationToken;
            if (token) {
                setResetToken(token);
            }
            setSuccessMsg(res?.message || 'OTP verified successfully! Please set your new password.');
            setStep('RESET_PASSWORD');
        } catch (err: any) {
            setError(err?.message || 'Invalid or expired OTP. (Note: Exceeding 3 failed attempts will invalidate the code)');
        } finally {
            setLoading(false);
        }
    };

    // ৩. পাসওয়ার্ড রিসেট করার রিকোয়েস্ট (/auth/reset-password)
    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccessMsg(null);

        if (!isPasswordValid) {
            setError('Please ensure your password meets all the complexity requirements below.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('New password and confirm password do not match.');
            return;
        }

        if (!resetToken) {
            setError('Verification session expired. Please verify your OTP code again.');
            setStep('VERIFY_OTP');
            return;
        }

        setLoading(true);
        try {
            const res = await apiClient.resetPassword(resetToken, newPassword);
            setSuccessMsg(res?.message || 'Password reset successfully!');
            setStep('SUCCESS');
        } catch (err: any) {
            setError(err?.message || 'Failed to reset password. Please start over or try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleResetFlow = () => {
        setStep('REQUEST_OTP');
        setEmail('');
        setOtp('');
        setResetToken('');
        setNewPassword('');
        setConfirmPassword('');
        setError(null);
        setSuccessMsg(null);
    };

    return (
        <div
            style={{
                width: '100%',
                minHeight: '80vh',
                backgroundColor: 'var(--bg-subtle)',
                padding: '2.5rem 1.25rem',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            }}
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: '480px',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
                    padding: '2rem',
                    boxSizing: 'border-box',
                }}
            >
                {/* হেডার */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.35rem 0' }}>
                        Security & Password
                    </h1>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                        Manage and reset your CareerPulse account password securely.
                    </p>
                </div>

                {/* স্টেপ প্রোগ্রেস বার */}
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
                    <span
                        style={{
                            padding: '0.25rem 0.75rem',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            backgroundColor: step === 'REQUEST_OTP' ? '#2563EB' : '#F1F5F9',
                            color: step === 'REQUEST_OTP' ? '#FFFFFF' : '#64748B',
                        }}
                    >
                        1. Send OTP
                    </span>
                    <span style={{ height: '1px', width: '20px', backgroundColor: '#CBD5E1' }} />
                    <span
                        style={{
                            padding: '0.25rem 0.75rem',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            backgroundColor: step === 'VERIFY_OTP' ? '#2563EB' : '#F1F5F9',
                            color: step === 'VERIFY_OTP' ? '#FFFFFF' : '#64748B',
                        }}
                    >
                        2. Verify
                    </span>
                    <span style={{ height: '1px', width: '20px', backgroundColor: '#CBD5E1' }} />
                    <span
                        style={{
                            padding: '0.25rem 0.75rem',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            backgroundColor: step === 'RESET_PASSWORD' || step === 'SUCCESS' ? '#2563EB' : '#F1F5F9',
                            color: step === 'RESET_PASSWORD' || step === 'SUCCESS' ? '#FFFFFF' : '#64748B',
                        }}
                    >
                        3. New Password
                    </span>
                </div>

                {/* এরর বা সাকসেস মেসেজ */}
                {error && (
                    <div
                        style={{
                            backgroundColor: '#FEF2F2',
                            border: '1px solid #FECACA',
                            color: '#DC2626',
                            padding: '0.75rem 1rem',
                            fontSize: '0.825rem',
                            marginBottom: '1.25rem',
                            lineHeight: 1.4,
                        }}
                    >
                        {error}
                    </div>
                )}

                {successMsg && (
                    <div
                        style={{
                            backgroundColor: '#ECFDF5',
                            border: '1px solid #A7F3D0',
                            color: '#059669',
                            padding: '0.75rem 1rem',
                            fontSize: '0.825rem',
                            marginBottom: '1.25rem',
                            lineHeight: 1.4,
                        }}
                    >
                        {successMsg}
                    </div>
                )}

                {step === 'REQUEST_OTP' && (
                    <form onSubmit={handleRequestOtp}>
                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                                Account Email
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@example.com"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 0.85rem',
                                    color: 'black',
                                    border: '1px solid var(--border-strong)',
                                    fontSize: '0.875rem',
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                }}
                            />
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.4rem' }}>
                                A 6-digit security code will be sent to your registered email.
                            </span>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                backgroundColor: '#2563EB',
                                color: '#FFFFFF',
                                fontWeight: 600,
                                fontSize: '0.88rem',
                                border: 'none',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                opacity: loading ? 0.7 : 1,
                            }}
                        >
                            {loading ? 'Sending Code...' : 'Send Security OTP'}
                        </button>
                    </form>
                )}

                {/* ধাপ ২: OTP ইনপুট ও ভেরিফিকেশন */}
                {step === 'VERIFY_OTP' && (
                    <form onSubmit={handleVerifyOtp}>
                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                                Enter 6-Digit OTP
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
                                    boxSizing: 'border-box',
                                }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                <span>Valid for 10 minutes</span>
                                <span
                                    onClick={() => setStep('REQUEST_OTP')}
                                    style={{ color: '#2563EB', cursor: 'pointer', fontWeight: 600 }}
                                >
                                    Change Email / Resend
                                </span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                backgroundColor: '#2563EB',
                                color: '#FFFFFF',
                                fontWeight: 600,
                                fontSize: '0.88rem',
                                border: 'none',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                opacity: loading ? 0.7 : 1,
                            }}
                        >
                            {loading ? 'Verifying OTP...' : 'Verify & Continue'}
                        </button>
                    </form>
                )}

                {/* ধাপ ৩: নতুন পাসওয়ার্ড সেট করা */}
                {step === 'RESET_PASSWORD' && (
                    <form onSubmit={handleResetPassword}>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                                New Password
                            </label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Enter strong password"
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 2.5rem 0.75rem 0.85rem',
                                        border: '1px solid var(--border-strong)',
                                        fontSize: '0.875rem',
                                        outline: 'none',
                                        boxSizing: 'border-box',
                                    }}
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
                                        padding: 0,
                                    }}
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                                Confirm New Password
                            </label>
                            <input
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm new password"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 0.85rem',
                                    border: '1px solid var(--border-strong)',
                                    fontSize: '0.875rem',
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                }}
                            />
                        </div>

                        {/* পাসওয়ার্ড রিকোয়ারমেন্টস চেকলিস্ট */}
                        <div
                            style={{
                                backgroundColor: 'var(--bg-subtle)',
                                border: '1px solid var(--border-subtle)',
                                padding: '0.75rem 0.85rem',
                                fontSize: '0.75rem',
                                marginBottom: '1.25rem',
                                lineHeight: 1.6,
                            }}
                        >
                            <div style={{ fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                                Password Must Contain:
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
                                <span style={{ color: passwordCriteria.length ? '#16A34A' : '#94A3B8', fontWeight: 500 }}>
                                    {passwordCriteria.length ? '✓' : '○'} Min 8 characters
                                </span>
                                <span style={{ color: passwordCriteria.uppercase ? '#16A34A' : '#94A3B8', fontWeight: 500 }}>
                                    {passwordCriteria.uppercase ? '✓' : '○'} Uppercase (A-Z)
                                </span>
                                <span style={{ color: passwordCriteria.lowercase ? '#16A34A' : '#94A3B8', fontWeight: 500 }}>
                                    {passwordCriteria.lowercase ? '✓' : '○'} Lowercase (a-z)
                                </span>
                                <span style={{ color: passwordCriteria.number ? '#16A34A' : '#94A3B8', fontWeight: 500 }}>
                                    {passwordCriteria.number ? '✓' : '○'} Number (0-9)
                                </span>
                                <span style={{ color: passwordCriteria.specialChar ? '#16A34A' : '#94A3B8', fontWeight: 500, gridColumn: 'span 2' }}>
                                    {passwordCriteria.specialChar ? '✓' : '○'} Special character (!@#$%^&*)
                                </span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !isPasswordValid}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                backgroundColor: isPasswordValid && !loading ? '#2563EB' : '#94A3B8',
                                color: '#FFFFFF',
                                fontWeight: 600,
                                fontSize: '0.88rem',
                                border: 'none',
                                cursor: isPasswordValid && !loading ? 'pointer' : 'not-allowed',
                            }}
                        >
                            {loading ? 'Updating Password...' : 'Save New Password'}
                        </button>
                    </form>
                )}

                {/* ধাপ ৪: সফল বার্তা */}
                {step === 'SUCCESS' && (
                    <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                        <div
                            style={{
                                width: '48px',
                                height: '48px',
                                backgroundColor: '#DCFCE7',
                                color: '#16A34A',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '22px',
                                fontWeight: 'bold',
                                margin: '0 auto 1rem auto',
                            }}
                        >
                            ✓
                        </div>
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>
                            Password Reset Complete!
                        </h2>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 1.5rem 0' }}>
                            Your account password has been updated successfully.
                        </p>
                        <button
                            onClick={handleResetFlow}
                            style={{
                                padding: '0.65rem 1.5rem',
                                backgroundColor: '#0F172A',
                                color: '#FFFFFF',
                                border: 'none',
                                fontSize: '0.85rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                            }}
                        >
                            Done
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}