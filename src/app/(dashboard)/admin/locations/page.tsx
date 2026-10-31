'use client';

import React, { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import { Location } from '@/types';
import {
    createLocationAction,
    updateLocationAction,
    deleteLocationAction,
} from '@/actions/locationActions';

export default function LocationsPage() {
    const [locations, setLocations] = useState<Location[]>([]);
    const [loading, setLoading] = useState(true);

    // Modal & Search States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Form Field State
    const [name, setName] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [formMsg, setFormMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const loadLocations = async () => {
        try {
            setLoading(true);
            const res = await apiClient.getLocations();
            const list = (res?.data || []) as Location[];
            setLocations(Array.isArray(list) ? list : []);
        } catch (err: any) {
            setFormMsg({ type: 'error', text: err?.message || 'Failed to load locations' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadLocations();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormMsg(null);

        const cleanName = name.trim();
        if (!cleanName) {
            setFormMsg({ type: 'error', text: 'Location name is required.' });
            return;
        }

        setSubmitting(true);

        try {
            if (editingId) {
                const res = await updateLocationAction(editingId, { name: cleanName });
                if (res.success) {
                    setFormMsg({ type: 'success', text: 'Location updated successfully!' });
                    resetForm();
                    await loadLocations();
                } else {
                    setFormMsg({ type: 'error', text: res.error || 'Update failed' });
                }
            } else {
                const res = await createLocationAction({ name: cleanName });
                if (res.success) {
                    setFormMsg({ type: 'success', text: 'Location created successfully!' });
                    resetForm();
                    await loadLocations();
                } else {
                    setFormMsg({ type: 'error', text: res.error || 'Creation failed' });
                }
            }
        } catch (err: any) {
            setFormMsg({ type: 'error', text: err?.message || 'An unexpected error occurred' });
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to permanently delete this location?')) return;

        try {
            const res = await deleteLocationAction(id);
            if (res.success) {
                await loadLocations();
            } else {
                alert(res.error || 'Failed to delete location');
            }
        } catch (err: any) {
            alert(err?.message || 'Delete operation failed');
        }
    };

    const handleEditClick = (loc: Location) => {
        setEditingId(loc.id);
        setName(loc.name);
        setIsModalOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetForm = () => {
        setEditingId(null);
        setName('');
    };

    const filteredLocations = locations.filter((loc) =>
        loc.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <>
            <style jsx global>{`
        .modal-desktop-table {
          display: block;
          width: 100%;
        }
        .modal-mobile-list {
          display: none;
        }

        @media (max-width: 640px) {
          .modal-desktop-table {
            display: none !important;
          }
          .modal-mobile-list {
            display: flex !important;
            flex-direction: column;
            gap: 0.75rem;
            padding: 0.75rem 0.25rem;
          }
        }
      `}</style>

            <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: 'Inter, system-ui, sans-serif', width: '100%', boxSizing: 'border-box' }}>

                {/* Top Header */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1.25rem',
                        backgroundColor: '#FFFFFF',
                        borderRadius: '16px',
                        padding: '1.75rem',
                        border: '1px solid #E2E8F0',
                        marginBottom: '1.75rem',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                        boxSizing: 'border-box',
                    }}
                >
                    <div>
                        <span
                            style={{
                                fontSize: '0.72rem',
                                fontWeight: 800,
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                color: '#1D4ED8',
                                backgroundColor: '#EFF6FF',
                                border: '1px solid #DBEAFE',
                                padding: '0.25rem 0.65rem',
                                borderRadius: '9999px',
                                display: 'inline-block',
                                marginBottom: '0.5rem',
                            }}
                        >
                            Regional Management
                        </span>
                        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.35rem 0', letterSpacing: '-0.02em' }}>
                            Job Locations
                        </h1>
                        <p style={{ color: '#64748B', fontSize: '0.85rem', margin: 0 }}>
                            Manage districts, divisions, and circular operational work locations.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem 1.4rem',
                            backgroundColor: '#2563EB',
                            color: '#FFFFFF',
                            fontWeight: 700,
                            fontSize: '0.86rem',
                            borderRadius: '10px',
                            border: 'none',
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)',
                            boxSizing: 'border-box',
                        }}
                    >
                        📍 View All Locations ({locations.length})
                    </button>
                </div>

                {/* Form Card */}
                <div
                    style={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: '16px',
                        border: '1px solid #E2E8F0',
                        padding: '1.75rem',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                        boxSizing: 'border-box',
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #F1F5F9' }}>
                        <div>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.25rem 0' }}>
                                {editingId ? 'Update Location' : 'Create New Location'}
                            </h2>
                            <p style={{ fontSize: '0.82rem', color: '#64748B', margin: 0 }}>
                                {editingId ? 'Modify official location entry.' : 'Add a district, city, or division.'}
                            </p>
                        </div>
                        {editingId && (
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#D97706', backgroundColor: '#FEF3C7', border: '1px solid #FDE68A', padding: '0.25rem 0.65rem', borderRadius: '9999px' }}>
                                Editing Mode
                            </span>
                        )}
                    </div>

                    {formMsg && (
                        <div
                            style={{
                                padding: '0.85rem 1rem',
                                marginBottom: '1.25rem',
                                fontSize: '0.85rem',
                                borderRadius: '8px',
                                backgroundColor: formMsg.type === 'success' ? '#ECFDF5' : '#FEF2F2',
                                color: formMsg.type === 'success' ? '#059669' : '#DC2626',
                                border: `1px solid ${formMsg.type === 'success' ? '#A7F3D0' : '#FECACA'}`,
                            }}
                        >
                            {formMsg.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.45rem' }}>
                                Location Name *
                            </label>
                            <input
                                type="text"
                                required
                                placeholder="e.g. Dhaka, Sylhet, Chittagong, Remote"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: '1px solid #CBD5E1',
                                    borderRadius: '8px',
                                    fontSize: '0.9rem',
                                    color: '#0F172A',
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                    backgroundColor: '#FFFFFF',
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                            <button
                                type="submit"
                                disabled={submitting}
                                style={{
                                    padding: '0.75rem 1.6rem',
                                    backgroundColor: '#2563EB',
                                    color: '#FFFFFF',
                                    fontWeight: 700,
                                    fontSize: '0.88rem',
                                    borderRadius: '10px',
                                    border: 'none',
                                    cursor: submitting ? 'not-allowed' : 'pointer',
                                    boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)',
                                }}
                            >
                                {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Create Location'}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    style={{
                                        padding: '0.75rem 1.4rem',
                                        backgroundColor: '#F8FAFC',
                                        color: '#64748B',
                                        border: '1px solid #CBD5E1',
                                        borderRadius: '10px',
                                        fontWeight: 600,
                                        fontSize: '0.85rem',
                                        cursor: 'pointer',
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Modal / Drawer for Viewing All Locations */}
                {isModalOpen && (
                    <div
                        style={{
                            position: 'fixed',
                            inset: 0,
                            backgroundColor: 'rgba(15, 23, 42, 0.55)',
                            backdropFilter: 'blur(3px)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 9999,
                            padding: '0.5rem',
                            boxSizing: 'border-box',
                        }}
                        onClick={(e) => {
                            if (e.target === e.currentTarget) setIsModalOpen(false);
                        }}
                    >
                        <div
                            style={{
                                width: '100%',
                                maxWidth: '750px',
                                maxHeight: '88vh',
                                backgroundColor: '#FFFFFF',
                                borderRadius: '16px',
                                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                                display: 'flex',
                                flexDirection: 'column',
                                position: 'relative',
                                overflow: 'hidden',
                                boxSizing: 'border-box',
                                border: '1px solid #E2E8F0',
                            }}
                        >
                            {/* Modal Header */}
                            <div
                                style={{
                                    padding: '1rem 1.25rem',
                                    borderBottom: '1px solid #E2E8F0',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    backgroundColor: '#FFFFFF',
                                }}
                            >
                                <div style={{ minWidth: 0 }}>
                                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.2 }}>
                                        All Locations ({locations.length})
                                    </h3>
                                    <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.78rem', color: '#64748B' }}>
                                        Manage or remove locations registered on the platform.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    style={{
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '8px',
                                        backgroundColor: '#F1F5F9',
                                        border: '1px solid #E2E8F0',
                                        fontSize: '1rem',
                                        fontWeight: 700,
                                        color: '#64748B',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                    }}
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Search Box */}
                            <div style={{ padding: '0.75rem 1.25rem', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                                <input
                                    type="text"
                                    placeholder="🔍 Search location..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '0.6rem 0.85rem',
                                        border: '1px solid #CBD5E1',
                                        borderRadius: '8px',
                                        fontSize: '0.85rem',
                                        color: '#0F172A',
                                        outline: 'none',
                                        boxSizing: 'border-box',
                                        backgroundColor: '#FFFFFF',
                                    }}
                                />
                            </div>

                            {/* Content Area */}
                            <div style={{ overflowY: 'auto', flex: 1, padding: '0.75rem 1rem' }}>
                                {loading ? (
                                    <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>Loading locations...</div>
                                ) : filteredLocations.length === 0 ? (
                                    <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>No locations found.</div>
                                ) : (
                                    <>
                                        {/* Desktop & Tablet Table */}
                                        <div className="modal-desktop-table">
                                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                                                <thead>
                                                    <tr style={{ borderBottom: '1px solid #E2E8F0', color: '#64748B', backgroundColor: '#F8FAFC' }}>
                                                        <th style={{ padding: '0.75rem 0.85rem', fontWeight: 700, width: '40%' }}>Location Name</th>
                                                        <th style={{ padding: '0.75rem 0.85rem', fontWeight: 700, width: '35%' }}>Slug</th>
                                                        <th style={{ padding: '0.75rem 0.85rem', textAlign: 'right', fontWeight: 700, width: '25%' }}>Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredLocations.map((loc) => (
                                                        <tr key={loc.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                                                            <td style={{ padding: '0.75rem 0.85rem', fontWeight: 700, color: '#0F172A' }}>
                                                                {loc.name}
                                                            </td>
                                                            <td style={{ padding: '0.75rem 0.85rem', color: '#64748B', fontFamily: 'monospace' }}>
                                                                {loc.slug}
                                                            </td>
                                                            <td style={{ padding: '0.75rem 0.85rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                                                <div style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center', justifyContent: 'flex-end', flexWrap: 'nowrap' }}>
                                                                    <button
                                                                        onClick={() => handleEditClick(loc)}
                                                                        style={{
                                                                            padding: '0.3rem 0.65rem',
                                                                            backgroundColor: '#EFF6FF',
                                                                            color: '#1D4ED8',
                                                                            border: '1px solid #DBEAFE',
                                                                            borderRadius: '6px',
                                                                            cursor: 'pointer',
                                                                            fontWeight: 700,
                                                                            fontSize: '0.75rem',
                                                                            whiteSpace: 'nowrap',
                                                                            flexShrink: 0,
                                                                        }}
                                                                    >
                                                                        Edit
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleDelete(loc.id)}
                                                                        style={{
                                                                            padding: '0.3rem 0.65rem',
                                                                            backgroundColor: '#FEF2F2',
                                                                            color: '#DC2626',
                                                                            border: '1px solid #FEE2E2',
                                                                            borderRadius: '6px',
                                                                            cursor: 'pointer',
                                                                            fontWeight: 700,
                                                                            fontSize: '0.75rem',
                                                                            whiteSpace: 'nowrap',
                                                                            flexShrink: 0,
                                                                        }}
                                                                    >
                                                                        Delete
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* Mobile Card List View (<= 640px) */}
                                        <div className="modal-mobile-list">
                                            {filteredLocations.map((loc) => (
                                                <div
                                                    key={loc.id}
                                                    style={{
                                                        backgroundColor: '#FFFFFF',
                                                        border: '1px solid #E2E8F0',
                                                        borderRadius: '10px',
                                                        padding: '0.85rem',
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        gap: '0.75rem',
                                                        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)',
                                                    }}
                                                >
                                                    <div style={{ minWidth: 0 }}>
                                                        <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0F172A', display: 'block' }}>
                                                            {loc.name}
                                                        </span>
                                                        <span style={{ fontSize: '0.75rem', color: '#64748B', fontFamily: 'monospace' }}>
                                                            {loc.slug}
                                                        </span>
                                                    </div>

                                                    {/* বাটন দুটি ফ্লেক্সবক্সে পাশাপাশি নিশ্চিত করা হয়েছে */}
                                                    <div style={{ display: 'flex', gap: '0.35rem', flexShrink: 0 }}>
                                                        <button
                                                            onClick={() => handleEditClick(loc)}
                                                            style={{
                                                                padding: '0.32rem 0.65rem',
                                                                backgroundColor: '#EFF6FF',
                                                                color: '#1D4ED8',
                                                                border: '1px solid #DBEAFE',
                                                                borderRadius: '6px',
                                                                cursor: 'pointer',
                                                                fontWeight: 700,
                                                                fontSize: '0.75rem',
                                                                whiteSpace: 'nowrap',
                                                            }}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(loc.id)}
                                                            style={{
                                                                padding: '0.32rem 0.65rem',
                                                                backgroundColor: '#FEF2F2',
                                                                color: '#DC2626',
                                                                border: '1px solid #FEE2E2',
                                                                borderRadius: '6px',
                                                                cursor: 'pointer',
                                                                fontWeight: 700,
                                                                fontSize: '0.75rem',
                                                                whiteSpace: 'nowrap',
                                                            }}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Modal Footer */}
                            <div style={{ padding: '0.75rem 1.25rem', borderTop: '1px solid #E2E8F0', textAlign: 'right', backgroundColor: '#F8FAFC' }}>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    style={{
                                        padding: '0.55rem 1.25rem',
                                        backgroundColor: '#FFFFFF',
                                        border: '1px solid #CBD5E1',
                                        borderRadius: '8px',
                                        color: '#475569',
                                        fontWeight: 600,
                                        fontSize: '0.82rem',
                                        cursor: 'pointer',
                                    }}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </>
    );
}