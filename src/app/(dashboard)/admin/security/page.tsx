'use client';

import React, { useState } from 'react';
import {
    LockKeyhole,
    ShieldCheck,
    KeyRound,
    Laptop,
    Smartphone,
    LogOut,
    History,
    AlertCircle,
    CheckCircle2,
    ToggleLeft,
    ToggleRight,
} from 'lucide-react';

export default function SecurityAndPrivacyPage() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [is2FAEnabled, setIs2FAEnabled] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handlePasswordUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);

        if (newPassword !== confirmPassword) {
            setMessage({ type: 'error', text: 'New passwords do not match.' });
            return;
        }

        if (newPassword.length < 8) {
            setMessage({ type: 'error', text: 'Password must be at least 8 characters long.' });
            return;
        }

        setLoading(true);
        // সিমুলেটেড আপডেট (আপনার ব্যাকএন্ড এপিআই থাকলে এখানে কল বসাতে পারেন)
        setTimeout(() => {
            setLoading(false);
            setMessage({ type: 'success', text: 'Security credentials updated successfully.' });
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        }, 600);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
            {/* ১. প্রিমিয়াম হেডার কার্ড */}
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
                        Manage administrative credentials, active browser sessions, and system privacy policies.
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

            {/* ফিডব্যাক মেসেজ */}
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

            {/* ২. মূল গ্রিড লেআউট */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    gap: '1.5rem',
                }}
            >
                {/* পাসওয়ার্ড চেঞ্জ কার্ড */}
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
                                Ensure your admin account uses a strong, unique password.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handlePasswordUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                                Current Password
                            </label>
                            <input
                                type="password"
                                required
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                placeholder="••••••••"
                                style={{
                                    width: '100%',
                                    padding: '0.65rem 0.85rem',
                                    border: '1px solid var(--border-strong)',
                                    borderRadius: '8px',
                                    fontSize: '0.88rem',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                                New Password
                            </label>
                            <input
                                type="password"
                                required
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="Minimum 8 characters"
                                style={{
                                    width: '100%',
                                    padding: '0.65rem 0.85rem',
                                    border: '1px solid var(--border-strong)',
                                    borderRadius: '8px',
                                    fontSize: '0.88rem',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                                Confirm New Password
                            </label>
                            <input
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Re-enter new password"
                                style={{
                                    width: '100%',
                                    padding: '0.65rem 0.85rem',
                                    border: '1px solid var(--border-strong)',
                                    borderRadius: '8px',
                                    fontSize: '0.88rem',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                }}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                marginTop: '0.5rem',
                                padding: '0.75rem',
                                background: '#0F172A',
                                color: '#FFFFFF',
                                borderRadius: '8px',
                                border: 'none',
                                fontWeight: 700,
                                fontSize: '0.88rem',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.2)',
                            }}
                        >
                            {loading ? 'Updating Credentials...' : 'Save Password Changes'}
                        </button>
                    </form>
                </div>

                {/* ডান পাশের কলাম: পলিসি ও সেশন কন্ট্রোল */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* টু-ফ্যাক্টর অথেন্টিকেশন কার্ড */}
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
                                    Require security code verification on each administrative sign-in.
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

                    {/* অ্যাক্টিভ সেশন কার্ড */}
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
                                    Devices currently authorized with valid JWT tokens.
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
                                            Chrome on Windows (Current)
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                            IP: 127.0.0.1 • Active right now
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

            {/* ৩. সাম্প্রতিক সিকিউরিটি অডিট হিস্টোরি */}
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
                        Recent Administrative Audit Trail
                    </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                        { event: 'Admin credentials authenticated via JWT Session', time: 'Just now', status: 'Success' },
                        { event: 'User status updated on candidate directory', time: '10 minutes ago', status: 'Notice' },
                        { event: 'Role delegation applied to publisher account', time: '2 hours ago', status: 'Notice' },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '0.85rem 1.25rem',
                                background: '#FAFAFC',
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