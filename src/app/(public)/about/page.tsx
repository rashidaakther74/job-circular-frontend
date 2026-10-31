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
        <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', width: '100%', boxSizing: 'border-box' }}>

            {/* ১. হিরো সেকশন - ন্যাভবারের সাথে নিখুঁত দূরত্ব ও স্বাচ্ছন্দ্যপূর্ণ স্পেসিং */}
            <section style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%)',
                borderBottom: '1px solid #E2E8F0',
                padding: '3rem 1.25rem 3.5rem 1.25rem',
                textAlign: 'center',
                width: '100%',
                boxSizing: 'border-box'
            }}>
                <div style={{ maxWidth: '850px', margin: '0 auto' }}>

                    {/* ব্যাজ */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        backgroundColor: '#EFF6FF',
                        border: '1px solid #DBEAFE',
                        color: '#1D4ED8',
                        padding: '0.35rem 0.9rem',
                        borderRadius: '9999px',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        marginBottom: '1.25rem'
                    }}>
                        <Terminal size={14} color="#2563EB" />
                        <span>Engineering & Core Architecture</span>
                    </div>

                    {/* মূল টাইটেল */}
                    <h1 style={{
                        fontSize: 'clamp(2rem, 4.5vw, 3rem)',
                        fontWeight: 900,
                        color: '#0F172A',
                        letterSpacing: '-0.03em',
                        lineHeight: 1.2,
                        margin: '0 0 1.25rem 0'
                    }}>
                        Architected for Absolute Verification.
                    </h1>

                    {/* সাব-টাইটেল */}
                    <p style={{
                        fontSize: '1.02rem',
                        color: '#475569',
                        lineHeight: 1.7,
                        maxWidth: '660px',
                        margin: '0 auto 2.25rem auto'
                    }}>
                        CareerPulse was built from the ground up by a 3-member engineering cohort to combat job scam proliferation and bring verifiable, latency-free career aggregation to Bangladesh.
                    </p>

                    {/* টেক স্ট্যাক হাইলাইটস রিবন */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                        gap: '1.25rem',
                        paddingTop: '1.5rem',
                        borderTop: '1px solid #E2E8F0',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: '#64748B'
                    }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#1E293B' }}>
                            <Layers size={15} color="#2563EB" /> Next.js App Router
                        </span>
                        <span style={{ color: '#CBD5E1' }}>•</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#1E293B' }}>
                            <ShieldCheck size={15} color="#059669" /> Strict Circular Auditing
                        </span>
                        <span style={{ color: '#CBD5E1' }}>•</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#1E293B' }}>
                            <Terminal size={15} color="#9333EA" /> REST & Edge API Infrastructure
                        </span>
                    </div>

                </div>
            </section>

            {/* ২. টিম মেম্বার্স কার্ড সেকশন */}
            <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 1.25rem 5rem 1.25rem', boxSizing: 'border-box' }}>

                {/* সেকশন হেডার */}
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                    <h2 style={{
                        fontSize: '2rem',
                        fontWeight: 800,
                        color: '#0F172A',
                        letterSpacing: '-0.025em',
                        margin: '0 0 0.5rem 0'
                    }}>
                        The Primary Developers
                    </h2>
                    <p style={{ fontSize: '0.92rem', color: '#64748B', margin: 0 }}>
                        The three engineering minds responsible for system deployment, UI/UX integrity, and reliable data channels.
                    </p>
                </div>

                {/* ৩ জনের রেসপনসিভ গ্রিড */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '2rem',
                    alignItems: 'stretch'
                }}>
                    {teamMembers.map((member) => (
                        <div
                            key={member.id}
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: '16px',
                                border: '1px solid #E2E8F0',
                                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                overflow: 'hidden'
                            }}
                            className="transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                        >
                            {/* টপ কালার বার */}
                            <div style={{ height: '4px', background: 'linear-gradient(90deg, #2563EB 0%, #4F46E5 100%)', width: '100%' }} />

                            <div style={{ padding: '2.5rem 2rem 2rem 2rem', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                                {/* ইমেজ ফ্রেম */}
                                <div style={{
                                    width: '160px',
                                    height: '160px',
                                    borderRadius: '16px',
                                    backgroundColor: '#F8FAFC',
                                    border: '1px solid #E2E8F0',
                                    padding: '4px',
                                    marginBottom: '1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    overflow: 'hidden'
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
                                                borderRadius: '12px'
                                            }}
                                        />
                                    ) : (
                                        <div style={{
                                            width: '3.5rem',
                                            height: '3.5rem',
                                            borderRadius: '12px',
                                            background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                                            color: '#FFFFFF',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '1.25rem',
                                            fontWeight: 800
                                        }}>
                                            {member.name.slice(0, 2).toUpperCase()}
                                        </div>
                                    )}
                                </div>

                                {/* মেম্বার নাম */}
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    fontWeight: 800,
                                    color: '#0F172A',
                                    letterSpacing: '-0.02em',
                                    margin: '0 0 0.5rem 0'
                                }}>
                                    {member.name}
                                </h3>

                                {/* রোল ব্যাজ */}
                                <div style={{ marginBottom: '1.1rem' }}>
                                    <span style={{
                                        display: 'inline-block',
                                        backgroundColor: '#EFF6FF',
                                        border: '1px solid #DBEAFE',
                                        color: '#1D4ED8',
                                        fontSize: '0.72rem',
                                        fontWeight: 800,
                                        letterSpacing: '0.04em',
                                        textTransform: 'uppercase',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '9999px'
                                    }}>
                                        {member.role}
                                    </span>
                                </div>

                                {/* ফোকাস ও রেসপন্সিবিলিটি */}
                                <p style={{
                                    fontSize: '0.85rem',
                                    color: '#64748B',
                                    lineHeight: 1.6,
                                    margin: 0
                                }}>
                                    {member.focus}
                                </p>
                            </div>

                            {/* সোশ্যাল লিঙ্ক বার */}
                            <div style={{
                                backgroundColor: '#F8FAFC',
                                borderTop: '1px solid #E2E8F0',
                                padding: '1rem 1.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem'
                            }}>
                                {member.github && (
                                    <a
                                        href={member.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            width: '2.25rem',
                                            height: '2.25rem',
                                            borderRadius: '8px',
                                            backgroundColor: '#FFFFFF',
                                            border: '1px solid #CBD5E1',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: '#334155',
                                            textDecoration: 'none'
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
                                            borderRadius: '8px',
                                            backgroundColor: '#FFFFFF',
                                            border: '1px solid #CBD5E1',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: '#334155',
                                            textDecoration: 'none'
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

                {/* ৩. অফিশিয়াল টিম ইনবক্স বার */}
                <div style={{
                    marginTop: '4rem',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '16px',
                    padding: '1.75rem 2rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1.25rem',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <div style={{
                            width: '2.75rem',
                            height: '2.75rem',
                            borderRadius: '10px',
                            backgroundColor: '#EFF6FF',
                            color: '#2563EB',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                        }}>
                            <Mail size={18} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>
                                Need to reach the engineering team?
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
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
                            padding: '0.7rem 1.5rem',
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            color: '#FFFFFF',
                            backgroundColor: '#2563EB',
                            textDecoration: 'none',
                            borderRadius: '10px',
                            boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)'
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