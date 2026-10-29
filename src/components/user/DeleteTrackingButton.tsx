'use client';

import { useState } from 'react';
import { Trash2, AlertCircle, X } from '@/components/common/Icons';
import { deleteTrackingAction } from '@/actions/trackerActions';

export default function DeleteTrackingButton({ applicationId }: { applicationId: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleConfirmDelete = async () => {
        setLoading(true);
        try {
            await deleteTrackingAction(applicationId);
            setIsOpen(false);
        } catch {
            alert('Failed to remove entry. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Trigger Button */}
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                title="Remove from diary"
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.45rem 0.6rem',
                    background: '#FEF2F2',
                    border: '1px solid #FECACA',
                    borderRadius: '6px',
                    color: '#DC2626',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                }}
            >
                <Trash2 size={13} />
            </button>

            {/* Custom Confirmation Modal */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(15, 23, 42, 0.65)',
                        backdropFilter: 'blur(4px)',
                        WebkitBackdropFilter: 'blur(4px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9999,
                        padding: '1rem',
                    }}
                    onClick={(e) => {
                        if (e.target === e.currentTarget && !loading) setIsOpen(false);
                    }}
                >
                    <div
                        style={{
                            width: '100%',
                            maxWidth: '420px',
                            background: '#FFFFFF',
                            borderRadius: '14px',
                            padding: '1.75rem',
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                            position: 'relative',
                            textAlign: 'center',
                        }}
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            disabled={loading}
                            style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                background: 'transparent',
                                border: 'none',
                                color: '#94A3B8',
                                cursor: 'pointer',
                                padding: '0.25rem',
                            }}
                        >
                            <X size={18} />
                        </button>

                        {/* Warning Icon */}
                        <div
                            style={{
                                width: '3.2rem',
                                height: '3.2rem',
                                borderRadius: '50%',
                                background: '#FEE2E2',
                                color: '#EF4444',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.25rem auto',
                            }}
                        >
                            <Trash2 size={24} />
                        </div>

                        {/* Title & Description */}
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.5rem 0' }}>
                            Remove from Diary?
                        </h3>
                        <p style={{ fontSize: '0.88rem', color: '#64748B', lineHeight: 1.5, margin: '0 0 1.75rem 0' }}>
                            Are you sure you want to delete this tracked application? All saved roll numbers, credentials, and notes will be permanently removed.
                        </p>

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                disabled={loading}
                                style={{
                                    flex: 1,
                                    padding: '0.7rem 1rem',
                                    borderRadius: '8px',
                                    border: '1px solid #CBD5E1',
                                    background: '#FFFFFF',
                                    color: '#475569',
                                    fontWeight: 700,
                                    fontSize: '0.88rem',
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleConfirmDelete}
                                disabled={loading}
                                style={{
                                    flex: 1,
                                    padding: '0.7rem 1rem',
                                    borderRadius: '8px',
                                    border: 'none',
                                    background: '#DC2626',
                                    color: '#FFFFFF',
                                    fontWeight: 700,
                                    fontSize: '0.88rem',
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                    boxShadow: '0 2px 6px rgba(220, 38, 38, 0.25)',
                                }}
                            >
                                {loading ? 'Deleting...' : 'Yes, Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}