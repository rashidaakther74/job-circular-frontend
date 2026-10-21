'use client';

import React, { useState } from 'react';
import {
    LockKeyhole,
    ShieldCheck,
    KeyRound,
    Laptop,
    LogOut,
    History,
    AlertCircle,
    CheckCircle2,
    ToggleLeft,
    ToggleRight,
} from 'lucide-react';
import { updatePasswordAction } from '@/actions/authActions';
import { EyeOff } from 'lucide-react';
import { Eye } from 'lucide-react';


export default function SecurityAndPrivacyPage() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [is2FAEnabled, setIs2FAEnabled] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const passwordCriteria = {
        length: newPassword.length >= 8,
        uppercase: /[A-Z]/.test(newPassword),
        lowercase: /[a-z]/.test(newPassword),
        number: /[0-9]/.test(newPassword),
        specialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(newPassword),
    };

    const isPasswordValid = Object.values(passwordCriteria).every(Boolean);

    const handlePasswordUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);

        if (!isPasswordValid) {
            setMessage({ type: 'error', text: 'Please ensure your new password satisfies all security requirements.' });
            return;
        }

        if (newPassword !== confirmPassword) {
            setMessage({ type: 'error', text: 'New password and confirm password do not match.' });
            return;
        }

        setLoading(true);
        try {
            const res = await updatePasswordAction(currentPassword, newPassword);

            if (res?.success) {
                setMessage({ type: 'success', text: res?.message || 'Password updated successfully!' });
                setCurrentPassword('');
                setNewPassword('');
                setConfirmPassword('');
            } else {
                setMessage({ type: 'error', text: res?.error || 'Failed to update password. Please check your current password.' });
            }
        } catch {
            setMessage({ type: 'error', text: 'An unexpected error occurred while communicating with the server.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
            {/* ১. হেডার কার্ড */}
            <div
                style={{
                    background: 'var(--bg-card)',
                    borderRadius: '16px',
                    border: '1px solid var(--border-subtle)',
                    padding: '2rem 2.25rem',
                    boxShadow: '0 2px 4px rgba(15, 23, 42, 0.03)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                }}
            >
                <div>
                    <span
                        style={{
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: '#2563EB',
                            background: 'var(--secondary-light)',
                            padding: '0.3rem 0.75rem',
                            borderRadius: '6px',
                            display: 'inline-block',
                        }}
                    >
                        System Protection
                    </span>
                    <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0.6rem 0 0.35rem 0' }}>
                        Security & Privacy
                    </h1>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
                        Manage account credentials, active browser sessions, and system privacy policies.
                    </p>
                </div>

                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.6rem 1rem',
                        background: '#F0FDF4',
                        border: '1px solid #BBF7D0',
                        borderRadius: '10px',
                        color: '#16A34A',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                    }}
                >
                    <ShieldCheck size={18} />
                    <span>System Protected</span>
                </div>
            </div>

            {/* ফিডব্যাক নোটিফিকেশন */}
            {message && (
                <div
                    style={{
                        padding: '1rem 1.25rem',
                        borderRadius: '12px',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.65rem',
                        background: message.type === 'success' ? '#ECFDF5' : '#FEF2F2',
                        border: message.type === 'success' ? '1px solid #A7F3D0' : '1px solid #FECACA',
                        color: message.type === 'success' ? '#065F46' : '#991B1B',
                    }}
                >
                    {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                    <span>{message.text}</span>
                </div>
            )}

            {/* ২. মূল গ্রিড */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    gap: '1.5rem',
                }}
            >
                {/* পাসওয়ার্ড আপডেট ফরম */}
                <div
                    style={{
                        background: 'var(--bg-card)',
                        borderRadius: '16px',
                        border: '1px solid var(--border-subtle)',
                        padding: '2rem',
                        boxShadow: '0 2px 4px rgba(15, 23, 42, 0.03)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.25rem',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div
                            style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '10px',
                                background: 'var(--secondary-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#2563EB',
                            }}
                        >
                            <KeyRound size={20} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                                Update Password
                            </h2>
                            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>
                                Ensure your account is protected with a strong, complex credential.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handlePasswordUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                        {/* Current Password Field */}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                                Current Password
                            </label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <input
                                    type={showCurrentPassword ? 'text' : 'password'}
                                    required
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    placeholder="••••••••"
                                    style={{
                                        width: '100%',
                                        padding: '0.65rem 2.5rem 0.65rem 0.85rem',
                                        border: '1px solid var(--border-strong)',
                                        borderRadius: '8px',
                                        fontSize: '0.88rem',
                                        color: 'var(--text-primary)',
                                        outline: 'none',
                                        background: 'var(--bg-card)',
                                        boxSizing: 'border-box',
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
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
                                    aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* New Password Field */}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                                New Password
                            </label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <input
                                    type={showNewPassword ? 'text' : 'password'}
                                    required
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Minimum 8 characters"
                                    style={{
                                        width: '100%',
                                        padding: '0.65rem 2.5rem 0.65rem 0.85rem',
                                        border: '1px solid var(--border-strong)',
                                        borderRadius: '8px',
                                        fontSize: '0.88rem',
                                        color: 'var(--text-primary)',
                                        outline: 'none',
                                        background: 'var(--bg-card)',
                                        boxSizing: 'border-box',
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowNewPassword(!showNewPassword)}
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
                                    aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Password Criteria Checklist */}
                        <div
                            style={{
                                backgroundColor: 'var(--bg-subtle)',
                                border: '1px solid var(--border-subtle)',
                                padding: '0.75rem 0.85rem',
                                fontSize: '0.74rem',
                                borderRadius: '8px',
                                lineHeight: 1.6,
                            }}
                        >
                            <div style={{ fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                                Password Must Contain:
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3px' }}>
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

                        {/* Confirm New Password Field */}
                        <div>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                                Confirm New Password
                            </label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Re-enter new password"
                                    style={{
                                        width: '100%',
                                        padding: '0.65rem 2.5rem 0.65rem 0.85rem',
                                        border: '1px solid var(--border-strong)',
                                        borderRadius: '8px',
                                        fontSize: '0.88rem',
                                        color: 'var(--text-primary)',
                                        outline: 'none',
                                        background: 'var(--bg-card)',
                                        boxSizing: 'border-box',
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !isPasswordValid}
                            style={{
                                marginTop: '0.5rem',
                                padding: '0.75rem',
                                background: !loading && isPasswordValid ? '#0F172A' : '#94A3B8',
                                color: '#FFFFFF',
                                borderRadius: '8px',
                                border: 'none',
                                fontWeight: 700,
                                fontSize: '0.88rem',
                                cursor: loading || !isPasswordValid ? 'not-allowed' : 'pointer',
                                boxShadow: !loading && isPasswordValid ? '0 4px 12px rgba(15, 23, 42, 0.2)' : 'none',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {loading ? 'Updating Credentials...' : 'Save Password Changes'}
                        </button>
                    </form>
                </div>

                {/* ডান পাশের কলাম: 2FA ও সেশন ট্র্যাকার */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* টু-ফ্যাক্টর অথেন্টিকেশন */}
                    <div
                        style={{
                            background: 'var(--bg-card)',
                            borderRadius: '16px',
                            border: '1px solid var(--border-subtle)',
                            padding: '1.75rem',
                            boxShadow: '0 2px 4px rgba(15, 23, 42, 0.03)',
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                                    Two-Factor Authentication (2FA)
                                </h3>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
                                    Require security code verification on each sign-in attempt.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIs2FAEnabled(!is2FAEnabled)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: is2FAEnabled ? '#2563EB' : '#94A3B8',
                                    padding: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                }}
                            >
                                {is2FAEnabled ? <ToggleRight size={38} /> : <ToggleLeft size={38} />}
                            </button>
                        </div>
                    </div>

                    {/* এক্টিভ সেশন */}
                    <div
                        style={{
                            background: 'var(--bg-card)',
                            borderRadius: '16px',
                            border: '1px solid var(--border-subtle)',
                            padding: '1.75rem',
                            boxShadow: '0 2px 4px rgba(15, 23, 42, 0.03)',
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                                    Active Sessions
                                </h3>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '3px 0 0 0' }}>
                                    Devices currently authorized with valid session tokens.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => alert('Terminated all other active browser tokens.')}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.4rem',
                                    padding: '0.45rem 0.85rem',
                                    borderRadius: '8px',
                                    background: '#FEF2F2',
                                    border: '1px solid #FECACA',
                                    color: '#DC2626',
                                    fontSize: '0.78rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                }}
                            >
                                <LogOut size={13} />
                                <span>Revoke Others</span>
                            </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '0.85rem 1rem',
                                    background: 'var(--bg-subtle)',
                                    borderRadius: '10px',
                                    border: '1px solid var(--border-subtle)',
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <Laptop size={18} color="#2563EB" />
                                    <div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                            Current Browser Session
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                            Active right now
                                        </div>
                                    </div>
                                </div>
                                <span
                                    style={{
                                        fontSize: '0.72rem',
                                        fontWeight: 700,
                                        color: '#16A34A',
                                        background: '#DCFCE7',
                                        padding: '0.2rem 0.5rem',
                                        borderRadius: '6px',
                                    }}
                                >
                                    This Device
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ৩. অডিট হিস্ট্রি */}
            <div
                style={{
                    background: 'var(--bg-card)',
                    borderRadius: '16px',
                    border: '1px solid var(--border-subtle)',
                    padding: '2rem',
                    boxShadow: '0 2px 4px rgba(15, 23, 42, 0.03)',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
                    <History size={18} color="#64748B" />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                        Recent Security Audit Trail
                    </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                        { event: 'Account credentials verified via secure session', time: 'Just now', status: 'Success' },
                        { event: 'Password security parameters synchronized', time: 'Today', status: 'Success' },
                        { event: 'Authorized access from current web client', time: 'Active', status: 'Notice' },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '0.85rem 1.25rem',
                                background: 'var(--bg-subtle)',
                                border: '1px solid var(--border-subtle)',
                                borderRadius: '10px',
                                fontSize: '0.84rem',
                            }}
                        >
                            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{item.event}</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{item.time}</span>
                                <span
                                    style={{
                                        fontSize: '0.72rem',
                                        fontWeight: 700,
                                        padding: '0.2rem 0.55rem',
                                        borderRadius: '6px',
                                        background: item.status === 'Success' ? '#F0FDF4' : '#EFF6FF',
                                        color: item.status === 'Success' ? '#16A34A' : '#2563EB',
                                    }}
                                >
                                    {item.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}