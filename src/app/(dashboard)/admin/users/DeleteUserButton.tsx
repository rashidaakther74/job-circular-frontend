'use client';

import React, { useState } from 'react';
import { Trash2, AlertTriangle, X } from 'lucide-react';

interface Props {
    userId: string;
    userName: string;
    userEmail: string;
    onDeleteAction: (userId: string) => Promise<void>;
}

export default function DeleteUserButton({ userId, userName, userEmail, onDeleteAction }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        try {
            setLoading(true);
            await onDeleteAction(userId);
            setIsOpen(false);
        } catch {
            alert('Failed to delete user.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* লাল ট্র্যাশ বাটন */}
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                title="Delete User Permanently"
                style={{
                    background: '#FEF2F2',
                    border: '1px solid #FECACA',
                    color: '#DC2626',
                    borderRadius: '8px',
                    padding: '0.45rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Trash2 size={15} />
            </button>

            {/* কনফার্মেশন মোডাল */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(15, 23, 42, 0.65)',
                        backdropFilter: 'blur(4px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9999,
                        padding: '1.25rem',
                    }}
                >
                    <div
                        style={{
                            background: 'var(--bg-card)',
                            borderRadius: '20px',
                            maxWidth: '460px',
                            width: '100%',
                            padding: '2rem',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                            border: '1px solid var(--border-subtle)',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                            <div
                                style={{
                                    width: '46px',
                                    height: '46px',
                                    borderRadius: '12px',
                                    background: '#FEE2E2',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#DC2626',
                                }}
                            >
                                <AlertTriangle size={24} />
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--text-muted)',
                                    cursor: 'pointer',
                                    padding: '0.25rem',
                                }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>
                            Confirm Account Deletion
                        </h3>

                        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                            Are you sure you want to permanently remove <strong style={{ color: 'var(--text-primary)' }}>{userName}</strong>? All their applications and saved records will be permanently purged.
                        </p>

                        <div
                            style={{
                                marginTop: '1.25rem',
                                padding: '0.85rem 1rem',
                                background: 'var(--bg-subtle)',
                                borderRadius: '10px',
                                border: '1px solid var(--border-subtle)',
                                fontSize: '0.82rem',
                                color: 'var(--text-secondary)',
                            }}
                        >
                            Email: <strong>{userEmail}</strong>
                        </div>

                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.75rem', justifyContent: 'flex-end' }}>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                style={{
                                    padding: '0.65rem 1.25rem',
                                    borderRadius: '10px',
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-strong)',
                                    color: 'var(--text-secondary)',
                                    fontSize: '0.88rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                }}
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={loading}
                                onClick={handleDelete}
                                style={{
                                    padding: '0.65rem 1.25rem',
                                    borderRadius: '10px',
                                    background: '#DC2626',
                                    border: 'none',
                                    color: '#FFFFFF',
                                    fontSize: '0.88rem',
                                    fontWeight: 600,
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                    boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)',
                                }}
                            >
                                {loading ? 'Deleting...' : 'Yes, Delete User'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}