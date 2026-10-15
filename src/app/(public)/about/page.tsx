import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, ShieldCheck, Terminal, Layers, ExternalLink } from '@/components/common/Icons';
import { SiGithub } from 'react-icons/si';
import { LiaLinkedin } from 'react-icons/lia';
import { teamMembers } from '@/data/Team';

export const metadata: Metadata = {
    title: 'About The Engineering Team | CareerPulse',
    description: 'The core developers and system architects behind the CareerPulse recruitment engine.',
};

export default function AboutPage() {
    return (
        <div style={{ background: 'var(--bg-card)', minHeight: '100vh', width: '100%' }}>
            {/* ১. এক্সিকিউটিভ হিরো সেকশন */}
            <section
                style={{
                    background: 'linear-gradient(180deg, #0B132B 0%, #0F172A 100%)',
                    color: '#FFFFFF',
                    padding: '5rem 1.25rem 4rem 1.25rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}
            >
                <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            background: 'rgba(16, 185, 129, 0.1)',
                            border: '1px solid rgba(16, 185, 129, 0.25)',
                            padding: '0.35rem 0.9rem',
                            borderRadius: '999px',
                            color: '#10B981',
                            fontSize: '0.75rem',
                            fontWeight: 800,
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            marginBottom: '1.25rem',
                        }}
                    >
                        <Terminal size={13} /> Engineering & Core Architecture
                    </div>

                    <h1
                        style={{
                            fontSize: '2.75rem',
                            fontWeight: 900,
                            letterSpacing: '-0.035em',
                            lineHeight: 1.2,
                            margin: '0 0 1rem 0',
                        }}
                    >
                        Architected for Absolute Verification.
                    </h1>

                    <p
                        style={{
                            fontSize: '1.05rem',
                            color: 'var(--text-muted)',
                            lineHeight: 1.7,
                            maxWidth: '680px',
                            margin: '0 auto',
                        }}
                    >
                        CareerPulse was built from the ground up by a 3-member engineering cohort to combat job scam proliferation and bring verifiable, latency-free career aggregation to Bangladesh.
                    </p>

                    {/* টেক স্ট্যাক হাইলাইটস রিবন */}
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                            gap: '1.5rem',
                            marginTop: '2.5rem',
                            paddingTop: '2rem',
                            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                            color: 'var(--text-secondary)',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                        }}
                    >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#CBD5E1' }}>
                            <Layers size={14} color="#38BDF8" /> Next.js App Router
                        </span>
                        <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>•</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#CBD5E1' }}>
                            <ShieldCheck size={14} color="#10B981" /> Strict Circular Auditing
                        </span>
                        <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>•</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#CBD5E1' }}>
                            <Terminal size={14} color="#A855F7" /> REST & Edge API Infrastructure
                        </span>
                    </div>
                </div>
            </section>

            {/* ২. ৩ জন নির্মাতার মূল গ্রিড */}
            <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem 1.25rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                    <h2
                        style={{
                            fontSize: '1.9rem',
                            fontWeight: 900,
                            color: 'var(--text-primary)',
                            letterSpacing: '-0.025em',
                            margin: '0 0 0.5rem 0',
                        }}
                    >
                        The Primary Developers
                    </h2>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: 0 }}>
                        The three engineering minds responsible for system deployment, UI/UX integrity, and reliable data channels.
                    </p>
                </div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '2rem',
                    }}
                >
                    {teamMembers.map((member) => (
                        <div
                            key={member.id}
                            style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-subtle)',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                boxShadow: '0 4px 20px rgba(15, 23, 42, 0.04)',
                                position: 'relative',
                            }}
                        >
                            {/* টপ ব্রাইট অ্যাকসেন্ট বার */}
                            <div
                                style={{
                                    height: '4px',
                                    background: 'linear-gradient(90deg, #0F172A 0%, #2563EB 100%)',
                                    width: '100%',
                                }}
                            />

                            <div style={{ padding: '2.5rem 2rem 2rem 2rem', textAlign: 'center' }}>
                                {/* ইমেজ ফ্রেম */}
                                <div
                                    style={{
                                        width: '180px',
                                        height: '180px',
                                        margin: '0 auto 1.5rem auto',
                                        background: 'var(--bg-subtle)',
                                        border: '1px solid var(--border-subtle)',
                                        padding: '5px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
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
                                            }}
                                        />
                                    ) : (
                                        <div
                                            style={{
                                                width: '3.5rem',
                                                height: '3.5rem',
                                                background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                                                color: '#FFFFFF',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '1.25rem',
                                                fontWeight: 900,
                                            }}
                                        >
                                            {member.name.slice(0, 2).toUpperCase()}
                                        </div>
                                    )}
                                </div>

                                <h3
                                    style={{
                                        fontSize: '1.3rem',
                                        fontWeight: 900,
                                        color: 'var(--text-primary)',
                                        letterSpacing: '-0.02em',
                                        margin: '0 0 0.35rem 0',
                                    }}
                                >
                                    {member.name}
                                </h3>

                                <div style={{ marginBottom: '1.1rem' }}>
                                    <span
                                        style={{
                                            display: 'inline-block',
                                            background: 'var(--secondary-light)',
                                            border: '1px solid #DBEAFE',
                                            color: '#1D4ED8',
                                            fontSize: '0.72rem',
                                            fontWeight: 800,
                                            letterSpacing: '0.04em',
                                            textTransform: 'uppercase',
                                            padding: '0.25rem 0.7rem',
                                        }}
                                    >
                                        {member.role}
                                    </span>
                                </div>

                                <p
                                    style={{
                                        fontSize: '0.85rem',
                                        color: 'var(--text-secondary)',
                                        lineHeight: 1.6,
                                        margin: 0,
                                        minHeight: '2.75rem',
                                    }}
                                >
                                    {member.focus}
                                </p>
                            </div>

                            {/* সোশ্যাল লিঙ্ক বার */}
                            <div
                                style={{
                                    background: 'var(--bg-subtle)',
                                    borderTop: '1px solid var(--border-subtle)',
                                    padding: '1rem 1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.75rem',
                                }}
                            >
                                {member.github && (
                                    <a
                                        href={member.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            width: '2.25rem',
                                            height: '2.25rem',
                                            background: 'var(--bg-card)',
                                            border: '1px solid var(--border-strong)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-primary)',
                                            textDecoration: 'none',
                                        }}
                                        title="GitHub Profile"
                                    >
                                        <SiGithub size={15} />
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
                                            border: '1px solid var(--border-strong)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-primary)',
                                            textDecoration: 'none',
                                        }}
                                        title="LinkedIn Profile"
                                    >
                                        <LiaLinkedin size={18} />
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ৩. অফিশিয়াল টিম ইনবক্স ও যোগাযোগ বার */}
                <div
                    style={{
                        marginTop: '3.5rem',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-subtle)',
                        padding: '1.75rem 2rem',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1.25rem',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <div
                            style={{
                                width: '2.5rem',
                                height: '2.5rem',
                                background: '#0F172A',
                                color: '#FFFFFF',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Mail size={16} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                                Need to reach the engineering team?
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                Direct channel for vulnerability reporting, platform suggestions, and administrative correspondence.
                            </div>
                        </div>
                    </div>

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
                            textDecoration: 'none',
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                        }}
                    >
                        <span>Contact Team Inbox</span>
                        <ExternalLink size={13} />
                    </Link>
                </div>
            </section>
        </div>
    );
}