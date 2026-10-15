import Link from 'next/link';
import { Users, ArrowRight } from '@/components/common/Icons';
import { teamMembers } from '@/data/Team';

export default function TeamTeaser() {
    return (
        <section
            style={{
                background: 'var(--bg-subtle)',
                borderTop: '1px solid var(--border-subtle)',
                borderBottom: '1px solid var(--border-subtle)',
                padding: '3rem 1.25rem',
            }}
        >
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1.5rem',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    {/* নির্মাতাদের অ্যাভাটার প্রিভিউ */}
                    <div style={{ display: 'flex', alignItems: 'center', marginLeft: '0.5rem' }}>
                        {teamMembers.map((member, idx) => (
                            <div
                                key={member.id}
                                style={{
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    border: '2px solid #FFFFFF',
                                    background: '#0F172A',
                                    marginLeft: idx === 0 ? 0 : '-12px',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#FFFFFF',
                                    fontSize: '0.8rem',
                                    fontWeight: 700,
                                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.1)',
                                }}
                            >
                                {member.image ? (
                                    <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    member.name.charAt(0)
                                )}
                            </div>
                        ))}
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.25rem 0' }}>
                            Built & Maintained by a 3-Member Engineering Team
                        </h4>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                            Learn more about the vision, architecture, and creators behind CareerPulse.
                        </p>
                    </div>
                </div>

                <Link
                    href="/about"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.65rem 1.35rem',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-strong)',
                        color: 'var(--text-primary)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                        borderRadius: '0px',
                        boxShadow: '0 2px 4px rgba(15, 23, 42, 0.02)',
                    }}
                >
                    <span>Meet the Creators</span>
                    <ArrowRight size={15} color="#2563EB" />
                </Link>
            </div>
        </section>
    );
}