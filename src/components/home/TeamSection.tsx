

import Link from 'next/link';
import { Mail, Users } from '@/components/common/Icons';
import { SiGithub } from 'react-icons/si';
import { LiaLinkedin } from 'react-icons/lia';
import { teamMembers } from '@/data/Team';

export default function TeamSection() {
    return (
        <section style={{
            background: 'var(--bg-card)',
            borderTop: '1px solid var(--border-subtle)',
            borderBottom: '1px solid var(--border-subtle)',
            padding: '5.5rem 1.25rem',
        }}>
            <div style={{ maxWidth: '1240px', margin: '0 auto' }}>

                {/* Section Header */}
                <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 4rem auto' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-subtle)',
                        padding: '0.35rem 0.85rem',
                        marginBottom: '1rem',
                    }}>
                        <Users size={14} style={{ color: '#2563EB' }} />
                        <span style={{
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            color: 'var(--text-primary)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                        }}>
                            Engineering & Core Creators
                        </span>
                    </div>

                    <h2 style={{
                        fontSize: '2.1rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.025em',
                        margin: '0 0 0.65rem 0',
                    }}>
                        Meet the Team Behind CareerPulse
                    </h2>

                    <p style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.92rem',
                        lineHeight: 1.6,
                        margin: 0,
                    }}>
                        Designed, architected, and continuously maintained by a dedicated three-member engineering team committed to transparent and scam-free recruitment data.
                    </p>
                </div>

                {/* 3 Members Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '2.25rem',
                    marginBottom: '3.5rem',
                }}>
                    {teamMembers.map((member) => (
                        <div
                            key={member.id}
                            style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-subtle)',
                                borderRadius: '0px',
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                boxShadow: '0 4px 20px rgba(15, 23, 42, 0.03)',
                                overflow: 'hidden',
                            }}
                            className="transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl group"
                        >
                            {/* Top Accent Strip */}
                            <div style={{
                                height: '4px',
                                background: 'linear-gradient(90deg, #0F172A 0%, #2563EB 100%)',
                                width: '100%',
                            }} />

                            <div style={{ padding: '2.5rem 2rem 1.75rem 2rem', textAlign: 'center' }}>
                                {/* Photo Frame Container */}
                                <div style={{
                                    width: '210px',
                                    height: '210px',
                                    margin: '0 auto 1.75rem auto',
                                    background: 'var(--bg-subtle)',
                                    border: '1px solid var(--border-subtle)',
                                    padding: '6px',
                                    position: 'relative',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}>
                                    {member.image ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                objectPosition: 'top center',
                                                borderRadius: '0px',
                                            }}
                                        />
                                    ) : (
                                        <div style={{ textAlign: 'center', padding: '1rem' }}>
                                            <div style={{
                                                width: '3.8rem',
                                                height: '3.8rem',
                                                background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                                                color: '#FFFFFF',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                margin: '0 auto 0.75rem auto',
                                                fontSize: '1.3rem',
                                                fontWeight: 800,
                                            }}>
                                                {member.name.slice(0, 2).toUpperCase()}
                                            </div>
                                            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                                                Photo Placeholder
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Member Identity */}
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    fontWeight: 800,
                                    color: 'var(--text-primary)',
                                    letterSpacing: '-0.02em',
                                    margin: '0 0 0.45rem 0',
                                }}>
                                    {member.name}
                                </h3>

                                {/* Role Pill Badge */}
                                <div style={{ marginBottom: '1.2rem' }}>
                                    <span style={{
                                        display: 'inline-block',
                                        background: 'var(--secondary-light)',
                                        border: '1px solid #DBEAFE',
                                        color: '#1D4ED8',
                                        fontSize: '0.72rem',
                                        fontWeight: 700,
                                        letterSpacing: '0.04em',
                                        textTransform: 'uppercase',
                                        padding: '0.3rem 0.75rem',
                                    }}>
                                        {member.role}
                                    </span>
                                </div>

                                {/* Focus Scope */}
                                <p style={{
                                    fontSize: '0.84rem',
                                    color: 'var(--text-secondary)',
                                    lineHeight: 1.6,
                                    margin: 0,
                                    minHeight: '2.8rem',
                                }}>
                                    {member.focus}
                                </p>
                            </div>

                            {/* Social Action Footer */}
                            <div style={{
                                background: 'var(--bg-subtle)',
                                borderTop: '1px solid var(--border-subtle)',
                                padding: '1rem 1.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem',
                            }}>
                                {member.github && (
                                    <a
                                        href={member.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            width: '2.25rem',
                                            height: '2.25rem',
                                            background: 'var(--bg-card)',
                                            border: '1px solid var(--border-subtle)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-primary)',
                                            textDecoration: 'none',
                                        }}
                                        className="hover:border-blue-600 hover:text-blue-600 transition-colors"
                                        title="GitHub Profile"
                                    >
                                        <SiGithub size={16} />
                                    </a>
                                )}
                                {member.linkedin && (
                                    <a
                                        href={member.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            width: '2.25rem',
                                            height: '2.25rem',
                                            background: 'var(--bg-card)',
                                            border: '1px solid var(--border-subtle)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-primary)',
                                            textDecoration: 'none',
                                        }}
                                        className="hover:border-blue-600 hover:text-blue-600 transition-colors"
                                        title="LinkedIn Profile"
                                    >
                                        <LiaLinkedin size={18} />
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Unified Team Contact Bar */}
                <div style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    padding: '1.75rem 2rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1.25rem',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <div style={{
                            width: '2.5rem',
                            height: '2.5rem',
                            background: '#0F172A',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <Mail size={16} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                                Need to reach the engineering team?
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                For bug reports, technical inquiries, or official collaboration.
                            </div>
                        </div>
                    </div>

                    {/* ক্লিক করলে সরাসরি team-inbox পেজে যাবে */}
                    <Link
                        href="/team-inbox"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            padding: '0.65rem 1.4rem',
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            color: '#FFFFFF',
                            background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                            border: 'none',
                            textDecoration: 'none',
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                        }}
                        className="hover:opacity-95 transition-opacity"
                    >
                        <span>Contact Team Inbox</span>
                    </Link>
                </div>

            </div>
        </section>
    );
}