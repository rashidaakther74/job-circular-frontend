'use client';

import { useState, useRef } from 'react';
import {
    User,
    GraduationCap,
    ShieldCheck,
    Lock,
    CheckCircle2,
    Camera
} from '@/components/common/Icons';

interface ProfileFormProps {
    initialUser: {
        id?: string;
        name?: string;
        email?: string;
        role?: string;
        phone?: string;
        location?: string;
    };
}

export default function ProfileForm({ initialUser }: ProfileFormProps) {
    const [name, setName] = useState(initialUser?.name || '');
    const [email] = useState(initialUser?.email || '');
    const [role] = useState(
        initialUser?.role === 'USER' ? 'Candidate (Jobseeker)' : (initialUser?.role || 'Jobseeker')
    );
    const [phone, setPhone] = useState(initialUser?.phone || '+880 1700-000000');
    const [location, setLocation] = useState(initialUser?.location || 'Dhaka, Bangladesh');

    // একাডেমিক স্টেট
    const [degree, setDegree] = useState('B.Sc. in Computer Science & Engineering');
    const [institute, setInstitute] = useState('University of Dhaka');
    const [cgpa, setCgpa] = useState('3.78');
    const [passingYear, setPassingYear] = useState('2022');

    // অবতার স্টেট
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [saving, setSaving] = useState(false);
    const [savedSuccess, setSavedSuccess] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setAvatarUrl(imageUrl);
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setSavedSuccess(false);

        setTimeout(() => {
            setSaving(false);
            setSavedSuccess(true);
            setTimeout(() => setSavedSuccess(false), 3000);
        }, 600);
    };

    return (
        <>
            <style jsx global>{`
        .profile-form-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 320px;
          gap: 1.75rem;
          align-items: start;
          width: 100%;
          box-sizing: border-box;
        }

        .profile-save-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.75rem 1.75rem;
          font-size: 0.88rem;
          font-weight: 700;
          color: #FFFFFF;
          background: #2563EB;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
          transition: background 0.15s ease;
        }

        .profile-save-btn:hover {
          background: #1D4ED8;
        }

        @media (max-width: 900px) {
          .profile-form-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }

          .profile-save-btn {
            width: 100% !important;
          }
        }
      `}</style>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: '1100px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>

                {/* Header */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    paddingBottom: '1.25rem',
                    borderBottom: '1px solid #E2E8F0',
                }}>
                    <div>
                        <div style={{
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            color: '#2563EB',
                            marginBottom: '0.25rem',
                        }}>
                            Account & Identity
                        </div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', margin: 0, letterSpacing: '-0.02em' }}>
                            Candidate Profile
                        </h1>
                        <p style={{ color: '#64748B', fontSize: '0.88rem', margin: '0.25rem 0 0 0' }}>
                            Keep your credentials synchronized for rapid circular application forms.
                        </p>
                    </div>

                    {savedSuccess && (
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            background: '#F0FDF4',
                            border: '1px solid #BBF7D0',
                            color: '#16A34A',
                            padding: '0.45rem 0.9rem',
                            borderRadius: '6px',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                        }}>
                            <CheckCircle2 size={15} /> Changes saved successfully!
                        </div>
                    )}
                </div>

                <form onSubmit={handleSave} className="profile-form-grid">

                    {/* বাম পাশের ফর্ম (Personal & Academic) */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: 0, width: '100%' }}>

                        {/* Personal Info Box */}
                        <div style={{
                            background: '#FFFFFF',
                            border: '1px solid #E2E8F0',
                            borderRadius: '12px',
                            padding: '1.5rem',
                            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                            boxSizing: 'border-box',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                                <div style={{
                                    width: '1.85rem',
                                    height: '1.85rem',
                                    borderRadius: '6px',
                                    background: '#EFF6FF',
                                    border: '1px solid #DBEAFE',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#2563EB',
                                }}>
                                    <User size={15} />
                                </div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                                    Personal Information
                                </h3>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '0.65rem 0.85rem',
                                            fontSize: '0.88rem',
                                            border: '1px solid #CBD5E1',
                                            borderRadius: '6px',
                                            color: '#0F172A',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                            backgroundColor: '#FFFFFF',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                                        <span>Email Address</span>
                                        <Lock size={11} title="Locked for security" />
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        readOnly
                                        disabled
                                        style={{
                                            width: '100%',
                                            padding: '0.65rem 0.85rem',
                                            fontSize: '0.88rem',
                                            border: '1px solid #E2E8F0',
                                            borderRadius: '6px',
                                            color: '#64748B',
                                            background: '#F8FAFC',
                                            cursor: 'not-allowed',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                                        Phone Number
                                    </label>
                                    <input
                                        type="text"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="+880 1..."
                                        style={{
                                            width: '100%',
                                            padding: '0.65rem 0.85rem',
                                            fontSize: '0.88rem',
                                            border: '1px solid #CBD5E1',
                                            borderRadius: '6px',
                                            color: '#0F172A',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                            backgroundColor: '#FFFFFF',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                                        Present Location
                                    </label>
                                    <input
                                        type="text"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        placeholder="City, Country"
                                        style={{
                                            width: '100%',
                                            padding: '0.65rem 0.85rem',
                                            fontSize: '0.88rem',
                                            border: '1px solid #CBD5E1',
                                            borderRadius: '6px',
                                            color: '#0F172A',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                            backgroundColor: '#FFFFFF',
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Academic Credentials Box */}
                        <div style={{
                            background: '#FFFFFF',
                            border: '1px solid #E2E8F0',
                            borderRadius: '12px',
                            padding: '1.5rem',
                            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                            boxSizing: 'border-box',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                                <div style={{
                                    width: '1.85rem',
                                    height: '1.85rem',
                                    borderRadius: '6px',
                                    background: '#EFF6FF',
                                    border: '1px solid #DBEAFE',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#2563EB',
                                }}>
                                    <GraduationCap size={16} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                                        Academic Credentials
                                    </h3>
                                    <span style={{ fontSize: '0.74rem', color: '#64748B' }}>
                                        Standard format for BPSC, Bank, and Teletalk circulars
                                    </span>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                                        Highest Degree
                                    </label>
                                    <input
                                        type="text"
                                        value={degree}
                                        onChange={(e) => setDegree(e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '0.65rem 0.85rem',
                                            fontSize: '0.88rem',
                                            border: '1px solid #CBD5E1',
                                            borderRadius: '6px',
                                            color: '#0F172A',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                            backgroundColor: '#FFFFFF',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                                        University / Board
                                    </label>
                                    <input
                                        type="text"
                                        value={institute}
                                        onChange={(e) => setInstitute(e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '0.65rem 0.85rem',
                                            fontSize: '0.88rem',
                                            border: '1px solid #CBD5E1',
                                            borderRadius: '6px',
                                            color: '#0F172A',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                            backgroundColor: '#FFFFFF',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                                        CGPA / Division
                                    </label>
                                    <input
                                        type="text"
                                        value={cgpa}
                                        onChange={(e) => setCgpa(e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '0.65rem 0.85rem',
                                            fontSize: '0.88rem',
                                            border: '1px solid #CBD5E1',
                                            borderRadius: '6px',
                                            color: '#0F172A',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                            backgroundColor: '#FFFFFF',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                                        Passing Year
                                    </label>
                                    <input
                                        type="text"
                                        value={passingYear}
                                        onChange={(e) => setPassingYear(e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '0.65rem 0.85rem',
                                            fontSize: '0.88rem',
                                            border: '1px solid #CBD5E1',
                                            borderRadius: '6px',
                                            color: '#0F172A',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                            backgroundColor: '#FFFFFF',
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* অ্যাকশন বাটন কন্টেইনার */}
                        <div>
                            <button
                                type="submit"
                                disabled={saving}
                                className="profile-save-btn"
                            >
                                {saving ? 'Saving Changes...' : 'Save Profile Details'}
                            </button>
                        </div>
                    </div>

                    {/* ডান পাশের কার্ড (Profile Photo & Status) */}
                    <div style={{
                        background: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '12px',
                        padding: '1.75rem 1.25rem',
                        textAlign: 'center',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                        boxSizing: 'border-box',
                        width: '100%',
                    }}>
                        {/* Avatar Container with Upload Icon */}
                        <div style={{ position: 'relative', width: '5.5rem', height: '5.5rem', margin: '0 auto 1.25rem auto' }}>
                            <div style={{
                                width: '100%',
                                height: '100%',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                                color: '#FFFFFF',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '2rem',
                                fontWeight: 800,
                                border: '3px solid #FFFFFF',
                                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.2)',
                            }}>
                                {avatarUrl ? (
                                    <img src={avatarUrl} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    name ? name[0].toUpperCase() : 'U'
                                )}
                            </div>

                            {/* Hidden Input & Camera Button */}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageChange}
                                accept="image/*"
                                style={{ display: 'none' }}
                            />
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                title="Upload profile picture"
                                style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    right: 0,
                                    width: '1.9rem',
                                    height: '1.9rem',
                                    borderRadius: '50%',
                                    background: '#0F172A',
                                    color: '#FFFFFF',
                                    border: '2px solid #FFFFFF',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
                                }}
                            >
                                <Camera size={12} />
                            </button>
                        </div>

                        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.2rem 0' }}>
                            {name || 'Candidate Name'}
                        </h3>
                        <div style={{ fontSize: '0.82rem', color: '#64748B', marginBottom: '1rem' }}>
                            {email}
                        </div>

                        {/* Verification Badge */}
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            background: '#F0FDF4',
                            border: '1px solid #DCFCE7',
                            color: '#16A34A',
                            padding: '0.3rem 0.75rem',
                            borderRadius: '20px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            marginBottom: '1.25rem',
                        }}>
                            <ShieldCheck size={14} /> Verified Candidate
                        </div>

                        {/* Account Role Read-Only Box */}
                        <div style={{
                            background: '#F8FAFC',
                            border: '1px solid #E2E8F0',
                            borderRadius: '8px',
                            padding: '0.85rem',
                            textAlign: 'left',
                            marginBottom: '1.25rem',
                        }}>
                            <div style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                System Account Role
                            </div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A', marginTop: '0.2rem' }}>
                                {role}
                            </div>
                        </div>

                        <div style={{
                            fontSize: '0.78rem',
                            color: '#475569',
                            textAlign: 'left',
                            lineHeight: 1.5,
                            padding: '0.85rem',
                            borderRadius: '8px',
                            background: '#EFF6FF',
                            border: '1px solid #DBEAFE',
                        }}>
                            <strong style={{ color: '#1E40AF', display: 'block', marginBottom: '0.2rem' }}>Application Notice:</strong>
                            Changes to your name, phone, and university records will be reflected automatically on saved circular drafts.
                        </div>
                    </div>

                </form>
            </div>
        </>
    );
}