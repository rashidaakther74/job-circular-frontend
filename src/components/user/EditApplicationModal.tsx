'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import {
    X,
    Eye,
    EyeOff,
    Pencil,
    Loader2,
    Calendar,
    Key,
    User,
    Hash,
    CreditCard,
    Link as LinkIcon,
    Check,
} from 'lucide-react';

interface ApplicationData {
    id: string;
    applicationUsername?: string;
    applicationPassword?: string;
    rollNumber?: string;
    admitCardUrl?: string;
    paymentTrxId?: string;
    examDate?: string;
    notes?: string;
    status?: string;
    job?: {
        title?: string;
        organization?: {
            name?: string;
        };
    };
}

interface EditApplicationModalProps {
    application: ApplicationData;
    token: string;
}

const STATUS_OPTIONS = [
    { value: 'SAVED', label: 'Saved' },
    { value: 'APPLIED', label: 'Applied' },
    { value: 'EXAM_SCHEDULED', label: 'Exam Scheduled' },
    { value: 'EXAM_COMPLETED', label: 'Exam Completed' },
    { value: 'RESULT_PUBLISHED', label: 'Result Published' },
    { value: 'SELECTED', label: 'Selected' },
    { value: 'REJECTED', label: 'Rejected' },
];

export default function EditApplicationModal({ application, token }: EditApplicationModalProps) {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    // ফরম স্টেট
    const [formData, setFormData] = useState({
        status: application.status || 'APPLIED',
        applicationUsername: application.applicationUsername || '',
        applicationPassword: application.applicationPassword || '',
        rollNumber: application.rollNumber || '',
        admitCardUrl: application.admitCardUrl || '',
        paymentTrxId: application.paymentTrxId || '',
        examDate: application.examDate ? new Date(application.examDate).toISOString().slice(0, 16) : '',
        notes: application.notes || '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMsg('');
        setSuccessMsg('');

        try {
            const payload: any = {
                status: formData.status,
                applicationUsername: formData.applicationUsername.trim(),
                applicationPassword: formData.applicationPassword.trim(),
                rollNumber: formData.rollNumber.trim(),
                admitCardUrl: formData.admitCardUrl.trim(),
                paymentTrxId: formData.paymentTrxId.trim(),
                notes: formData.notes.trim(),
            };

            if (formData.examDate) {
                payload.examDate = new Date(formData.examDate).toISOString();
            }

            await apiClient.updateApplication(application.id, payload, token);

            setSuccessMsg('Application details updated successfully!');
            setTimeout(() => {
                setIsOpen(false);
                setSuccessMsg('');
                router.refresh();
            }, 700);
        } catch (err: any) {
            setErrorMsg(err?.message || 'Failed to update application');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.45rem 0.8rem',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#2563EB',
                    background: '#EFF6FF',
                    border: '1px solid #DBEAFE',
                    borderRadius: '6px',
                    cursor: 'pointer',
                }}
                className="hover:bg-blue-100 transition-colors"
            >
                <Pencil size={12} />
                <span>Edit Tracking</span>
            </button>

            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 9999,
                        backgroundColor: 'rgba(15, 23, 42, 0.65)',
                        backdropFilter: 'blur(4px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '1rem',
                    }}
                >
                    <div
                        style={{
                            background: 'var(--bg-card, #FFFFFF)',
                            border: '1px solid var(--border-subtle, #E2E8F0)',
                            borderRadius: '14px',
                            width: '100%',
                            maxWidth: '640px',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                            position: 'relative',
                            padding: '1.75rem',
                        }}
                    >
                        {/* Header */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: 0 }}>
                                    Update Application Diary
                                </h3>
                                <p style={{ color: 'var(--text-secondary, #64748B)', fontSize: '0.82rem', margin: '0.2rem 0 0 0' }}>
                                    {application.job?.title || 'Job Circular Application'}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--text-muted, #94A3B8)',
                                    cursor: 'pointer',
                                    padding: '0.35rem',
                                }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {errorMsg && (
                            <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626', padding: '0.65rem 0.9rem', borderRadius: '6px', fontSize: '0.82rem', marginBottom: '1rem' }}>
                                {errorMsg}
                            </div>
                        )}

                        {successMsg && (
                            <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', color: '#059669', padding: '0.65rem 0.9rem', borderRadius: '6px', fontSize: '0.82rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <Check size={16} /> {successMsg}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {/* Status Field */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginBottom: '0.35rem' }}>
                                    Application Status
                                </label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%',
                                        padding: '0.6rem 0.75rem',
                                        borderRadius: '6px',
                                        border: '1px solid var(--border-strong, #CBD5E1)',
                                        background: 'var(--bg-card, #FFFFFF)',
                                        color: 'var(--text-primary, #0F172A)',
                                        fontSize: '0.85rem',
                                    }}
                                >
                                    {STATUS_OPTIONS.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Portal Username & Password */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginBottom: '0.35rem' }}>
                                        <User size={13} color="#2563EB" /> Portal Username / ID
                                    </label>
                                    <input
                                        type="text"
                                        name="applicationUsername"
                                        value={formData.applicationUsername}
                                        onChange={handleChange}
                                        placeholder="e.g. BPSC-USER-98210"
                                        style={{
                                            width: '100%',
                                            padding: '0.6rem 0.75rem',
                                            borderRadius: '6px',
                                            border: '1px solid var(--border-strong, #CBD5E1)',
                                            background: 'var(--bg-card, #FFFFFF)',
                                            color: 'var(--text-primary, #0F172A)',
                                            fontSize: '0.85rem',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginBottom: '0.35rem' }}>
                                        <Key size={13} color="#D97706" /> Portal Password
                                    </label>
                                    <div style={{ position: 'relative' }}>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="applicationPassword"
                                            value={formData.applicationPassword}
                                            onChange={handleChange}
                                            placeholder="e.g. MySecretPass!2026"
                                            style={{
                                                width: '100%',
                                                padding: '0.6rem 2.2rem 0.6rem 0.75rem',
                                                borderRadius: '6px',
                                                border: '1px solid var(--border-strong, #CBD5E1)',
                                                background: 'var(--bg-card, #FFFFFF)',
                                                color: 'var(--text-primary, #0F172A)',
                                                fontSize: '0.85rem',
                                                boxSizing: 'border-box',
                                            }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            style={{
                                                position: 'absolute',
                                                right: '0.6rem',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                background: 'transparent',
                                                border: 'none',
                                                color: 'var(--text-muted, #94A3B8)',
                                                cursor: 'pointer',
                                                padding: 0,
                                            }}
                                        >
                                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Roll Number & Payment Trx ID */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginBottom: '0.35rem' }}>
                                        <Hash size={13} color="#2563EB" /> Roll / Index Number
                                    </label>
                                    <input
                                        type="text"
                                        name="rollNumber"
                                        value={formData.rollNumber}
                                        onChange={handleChange}
                                        placeholder="e.g. 504921"
                                        style={{
                                            width: '100%',
                                            padding: '0.6rem 0.75rem',
                                            borderRadius: '6px',
                                            border: '1px solid var(--border-strong, #CBD5E1)',
                                            background: 'var(--bg-card, #FFFFFF)',
                                            color: 'var(--text-primary, #0F172A)',
                                            fontSize: '0.85rem',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginBottom: '0.35rem' }}>
                                        <CreditCard size={13} color="#059669" /> Payment Trx ID
                                    </label>
                                    <input
                                        type="text"
                                        name="paymentTrxId"
                                        value={formData.paymentTrxId}
                                        onChange={handleChange}
                                        placeholder="e.g. BLX982312K"
                                        style={{
                                            width: '100%',
                                            padding: '0.6rem 0.75rem',
                                            borderRadius: '6px',
                                            border: '1px solid var(--border-strong, #CBD5E1)',
                                            background: 'var(--bg-card, #FFFFFF)',
                                            color: 'var(--text-primary, #0F172A)',
                                            fontSize: '0.85rem',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Admit Card URL & Exam Date */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginBottom: '0.35rem' }}>
                                        <LinkIcon size={13} color="#2563EB" /> Admit Card URL
                                    </label>
                                    <input
                                        type="url"
                                        name="admitCardUrl"
                                        value={formData.admitCardUrl}
                                        onChange={handleChange}
                                        placeholder="https://.../admit.pdf"
                                        style={{
                                            width: '100%',
                                            padding: '0.6rem 0.75rem',
                                            borderRadius: '6px',
                                            border: '1px solid var(--border-strong, #CBD5E1)',
                                            background: 'var(--bg-card, #FFFFFF)',
                                            color: 'var(--text-primary, #0F172A)',
                                            fontSize: '0.85rem',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginBottom: '0.35rem' }}>
                                        <Calendar size={13} color="#D97706" /> Exam Date & Time
                                    </label>
                                    <input
                                        type="datetime-local"
                                        name="examDate"
                                        value={formData.examDate}
                                        onChange={handleChange}
                                        style={{
                                            width: '100%',
                                            padding: '0.6rem 0.75rem',
                                            borderRadius: '6px',
                                            border: '1px solid var(--border-strong, #CBD5E1)',
                                            background: 'var(--bg-card, #FFFFFF)',
                                            color: 'var(--text-primary, #0F172A)',
                                            fontSize: '0.85rem',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Personal Notes */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary, #0F172A)', marginBottom: '0.35rem' }}>
                                    Diary Notes / Exam Center
                                </label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    rows={3}
                                    placeholder="e.g. প্রিলিমিনারি পরীক্ষা মিরপুর কেন্দ্রে অনুষ্ঠিত হবে..."
                                    style={{
                                        width: '100%',
                                        padding: '0.6rem 0.75rem',
                                        borderRadius: '6px',
                                        border: '1px solid var(--border-strong, #CBD5E1)',
                                        background: 'var(--bg-card, #FFFFFF)',
                                        color: 'var(--text-primary, #0F172A)',
                                        fontSize: '0.85rem',
                                        boxSizing: 'border-box',
                                        resize: 'vertical',
                                    }}
                                />
                            </div>

                            {/* Action Buttons */}
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    style={{
                                        padding: '0.6rem 1.1rem',
                                        fontSize: '0.84rem',
                                        fontWeight: 600,
                                        background: 'var(--bg-subtle, #F1F5F9)',
                                        border: '1px solid var(--border-subtle, #E2E8F0)',
                                        borderRadius: '6px',
                                        color: 'var(--text-secondary, #64748B)',
                                        cursor: 'pointer',
                                    }}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.4rem',
                                        padding: '0.6rem 1.4rem',
                                        fontSize: '0.84rem',
                                        fontWeight: 700,
                                        background: '#2563EB',
                                        border: 'none',
                                        borderRadius: '6px',
                                        color: '#FFFFFF',
                                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                        opacity: isSubmitting ? 0.8 : 1,
                                    }}
                                >
                                    {isSubmitting && <Loader2 size={15} className="animate-spin" />}
                                    <span>{isSubmitting ? 'Updating...' : 'Save Updates'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}