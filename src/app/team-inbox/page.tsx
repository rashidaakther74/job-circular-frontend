'use client';

import Link from 'next/link';
import { Send, Mail, MessageSquare, User, ChevronLeft, ShieldCheck } from 'lucide-react';

export default function TeamInboxPage() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // আপাতত স্ট্যাটিক রাখা হলো, পরে ব্যাকএন্ড API যুক্ত করবেন
        alert('Thank you! Your message has been received.');
    };

    return (
        <main style={{ background: 'var(--bg-card)', minHeight: '100vh', paddingBottom: '6rem' }}>

            {/* Top Breadcrumb Navigation */}
            <div style={{
                borderBottom: '1px solid var(--border-subtle)',
                padding: '1.25rem 1.5rem',
                background: 'var(--bg-subtle)',
            }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center' }}>
                    <Link
                        href="/"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            fontSize: '0.84rem',
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                            fontWeight: 700,
                        }}
                        className="hover:text-blue-600 transition-colors"
                    >
                        <ChevronLeft size={16} />
                        Back to Home
                    </Link>
                </div>
            </div>

            {/* Main Content Container */}
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '4rem 1.25rem 0 1.25rem' }}>

                {/* Page Header */}
                <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3.5rem auto' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        background: 'var(--secondary-light)',
                        border: '1px solid #DBEAFE',
                        padding: '0.35rem 0.85rem',
                        marginBottom: '1rem',
                    }}>
                        <MessageSquare size={14} style={{ color: '#2563EB' }} />
                        <span style={{
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            color: '#1D4ED8',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                        }}>
                            Direct Channel
                        </span>
                    </div>

                    <h1 style={{
                        fontSize: '2.3rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.025em',
                        margin: '0 0 0.75rem 0',
                    }}>
                        Connect with the Core Team
                    </h1>

                    <p style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.94rem',
                        lineHeight: 1.6,
                        margin: 0,
                    }}>
                        Have feedback, found a system bug, or exploring a partnership? Drop a message directly to our engineering desk.
                    </p>
                </div>

                {/* 2-Column Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '2.5rem',
                    alignItems: 'start',
                }}>

                    {/* Left Column: Team Channel Info */}
                    <div style={{
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-subtle)',
                        padding: '2.5rem 2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2rem',
                    }}>
                        <div>
                            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                                Engineering Desk
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                                CareerPulse Core
                            </h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: '0.65rem' }}>
                                Messages submitted through this inbox are routed to Md. Masum Ahmed, Rakib Hossain, and Rashida Akter.
                            </p>
                        </div>

                        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                <div style={{
                                    width: '2rem',
                                    height: '2rem',
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-strong)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#2563EB',
                                }}>
                                    <Mail size={14} />
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Official Email</div>
                                    <div style={{ fontSize: '0.86rem', color: 'var(--text-primary)', fontWeight: 700 }}>team@careerpulse.com</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                <div style={{
                                    width: '2rem',
                                    height: '2rem',
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-strong)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#2563EB',
                                }}>
                                    <ShieldCheck size={15} />
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Response Protocol</div>
                                    <div style={{ fontSize: '0.86rem', color: 'var(--text-primary)', fontWeight: 700 }}>Within 24 to 48 hours</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Message Form */}
                    <div style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-subtle)',
                        padding: '2.5rem',
                        boxShadow: '0 4px 20px rgba(15, 23, 42, 0.03)',
                    }}>
                        <form onSubmit={handleSubmit}>

                            {/* Full Name */}
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
                                    Full Name
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <User size={16} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem 0.9rem 0.75rem 2.5rem',
                                            border: '1px solid var(--border-strong)',
                                            borderRadius: '0px',
                                            fontSize: '0.88rem',
                                            color: 'var(--text-primary)',
                                            background: 'var(--bg-card)',
                                        }}
                                        className="focus:outline-none focus:border-blue-600"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
                                    Your Email
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={16} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                    <input
                                        type="email"
                                        placeholder="name@example.com"
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem 0.9rem 0.75rem 2.5rem',
                                            border: '1px solid var(--border-strong)',
                                            borderRadius: '0px',
                                            fontSize: '0.88rem',
                                            color: 'var(--text-primary)',
                                            background: 'var(--bg-card)',
                                        }}
                                        className="focus:outline-none focus:border-blue-600"
                                    />
                                </div>
                            </div>

                            {/* Subject */}
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g., Technical Feedback or Issue"
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 0.9rem',
                                        border: '1px solid var(--border-strong)',
                                        borderRadius: '0px',
                                        fontSize: '0.88rem',
                                        color: 'var(--text-primary)',
                                        background: 'var(--bg-card)',
                                    }}
                                    className="focus:outline-none focus:border-blue-600"
                                />
                            </div>

                            {/* Message */}
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
                                    Message
                                </label>
                                <textarea
                                    rows={5}
                                    placeholder="Write your message here..."
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '0.85rem',
                                        border: '1px solid var(--border-strong)',
                                        borderRadius: '0px',
                                        fontSize: '0.88rem',
                                        color: 'var(--text-primary)',
                                        background: 'var(--bg-card)',
                                        resize: 'vertical',
                                    }}
                                    className="focus:outline-none focus:border-blue-600"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                style={{
                                    width: '100%',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    padding: '0.85rem',
                                    fontSize: '0.86rem',
                                    fontWeight: 800,
                                    color: '#FFFFFF',
                                    background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                                    border: 'none',
                                    borderRadius: '0px',
                                    cursor: 'pointer',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                                }}
                                className="hover:opacity-95 transition-opacity"
                            >
                                <span>Send Message</span>
                                <Send size={15} />
                            </button>
                        </form>
                    </div>

                </div>

            </div>
        </main>
    );
}