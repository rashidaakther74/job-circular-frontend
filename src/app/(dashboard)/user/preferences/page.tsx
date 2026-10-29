'use client';

import { useState, useEffect } from 'react';
import {
    getPreferencesAction,
    savePreferencesAction,
    deleteKeywordAction,
} from '@/actions/preferenceActions';
import { Tag, Sparkles, Check, X, Plus, Bookmark, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function UserPreferencesPage() {
    const [categories, setCategories] = useState<any[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [keywords, setKeywords] = useState<string[]>([]);
    const [keywordInput, setKeywordInput] = useState('');

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // Initial Data Fetch via Server Action
    const loadData = async () => {
        setLoading(true);
        setErrorMessage('');
        try {
            const res = await getPreferencesAction();
            if (res.success && res.data) {
                setCategories(res.data.allCategories || []);
                setSelectedCategories(res.data.categoryIds || []);
                setKeywords(res.data.keywords || []);
            } else {
                setErrorMessage(res.error || 'Failed to load preferences.');
            }
        } catch {
            setErrorMessage('Could not load preferences. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Category Toggle Handler
    const toggleCategory = (id: string) => {
        setSelectedCategories((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    // Add Keyword
    const handleAddKeyword = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const trimmed = keywordInput.trim();
        if (!trimmed) return;

        if (keywords.some((k) => k.toLowerCase() === trimmed.toLowerCase())) {
            setKeywordInput('');
            return;
        }

        setKeywords((prev) => [...prev, trimmed]);
        setKeywordInput('');
    };

    // Remove Keyword with Backend Call
    const handleRemoveKeyword = async (keywordToRemove: string) => {
        // তাৎক্ষণিক UI থেকে সরানো
        setKeywords((prev) => prev.filter((k) => k !== keywordToRemove));
        try {
            await deleteKeywordAction(keywordToRemove);
        } catch (err) {
            console.error('Failed to delete keyword directly:', err);
        }
    };

    // Save All Preferences
    const handleSave = async () => {
        setSaving(true);
        setSuccessMessage('');
        setErrorMessage('');

        try {
            const res = await savePreferencesAction(selectedCategories, keywords);
            if (res.success) {
                setSuccessMessage('Job preferences saved successfully! Your feed is now updated.');
                confetti({
                    particleCount: 50,
                    spread: 60,
                    origin: { y: 0.8 },
                });
                setTimeout(() => setSuccessMessage(''), 4000);
            } else {
                setErrorMessage(res.error || 'Failed to save preferences.');
            }
        } catch {
            setErrorMessage('Something went wrong while saving.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div style={{ padding: '4rem', textAlign: 'center', color: '#64748B', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <RefreshCw size={24} className="animate-spin" color="#2563EB" />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Loading your personalized preferences...</span>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '920px', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Header */}
            <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>
                    Candidate Personalization Workspace
                </div>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', margin: 0, letterSpacing: '-0.02em' }}>
                    My Job Categories & Keywords
                </h1>
                <p style={{ color: '#64748B', fontSize: '0.88rem', margin: '0.35rem 0 0 0' }}>
                    Select the sectors you are targeting and add custom keywords. We customize your personalized job feed and push alerts based on these.
                </p>
            </div>

            {/* Alert Messages */}
            {successMessage && (
                <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', padding: '0.85rem 1.25rem', borderRadius: '8px', color: '#065F46', fontSize: '0.88rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Check size={16} color="#059669" />
                    <span>{successMessage}</span>
                </div>
            )}
            {errorMessage && (
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', padding: '0.85rem 1.25rem', borderRadius: '8px', color: '#991B1B', fontSize: '0.88rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <X size={16} color="#DC2626" />
                    <span>{errorMessage}</span>
                </div>
            )}

            {/* 1. Target Categories Section */}
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '1.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.03)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Bookmark size={18} color="#2563EB" />
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                            Preferred Job Categories
                        </h2>
                    </div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: selectedCategories.length > 0 ? '#2563EB' : '#94A3B8' }}>
                        {selectedCategories.length} selected
                    </span>
                </div>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginBottom: '1.25rem' }}>
                    Click to select the categories you want to follow:
                </p>

                {/* Categories Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    {categories.map((cat) => {
                        const isSelected = selectedCategories.includes(cat.id);
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => toggleCategory(cat.id)}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.45rem',
                                    padding: '0.55rem 1.1rem',
                                    borderRadius: '9999px',
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.15s ease',
                                    border: isSelected ? '1.5px solid #2563EB' : '1px solid #CBD5E1',
                                    background: isSelected ? '#EFF6FF' : '#FFFFFF',
                                    color: isSelected ? '#1D4ED8' : '#334155',
                                    boxShadow: isSelected ? '0 2px 6px rgba(37, 99, 235, 0.15)' : 'none',
                                }}
                            >
                                {isSelected ? (
                                    <Check size={14} color="#2563EB" strokeWidth={3} />
                                ) : (
                                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#CBD5E1' }} />
                                )}
                                <span>{cat.name}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* 2. Target Keywords Section */}
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '1.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.03)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                    <Tag size={18} color="#059669" />
                    <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                        My Keywords & Skills
                    </h2>
                </div>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginBottom: '1.25rem' }}>
                    Add job roles or designations (e.g. <em>Software Engineer, Officer Cash, BCS General</em>):
                </p>

                {/* Keyword Input Box */}
                <form onSubmit={handleAddKeyword} style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.25rem', maxWidth: '520px' }}>
                    <input
                        type="text"
                        value={keywordInput}
                        onChange={(e) => setKeywordInput(e.target.value)}
                        placeholder="Type keyword and press Enter..."
                        style={{
                            flex: 1,
                            padding: '0.65rem 0.9rem',
                            borderRadius: '8px',
                            border: '1.5px solid #CBD5E1',
                            fontSize: '0.88rem',
                            outline: 'none',
                            boxSizing: 'border-box',
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            background: '#0F172A',
                            color: '#FFFFFF',
                            border: 'none',
                            padding: '0.65rem 1.15rem',
                            borderRadius: '8px',
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                        }}
                    >
                        <Plus size={15} /> Add
                    </button>
                </form>

                {/* Active Keywords Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', minHeight: '38px', alignItems: 'center' }}>
                    {keywords.length === 0 ? (
                        <span style={{ fontSize: '0.84rem', color: '#94A3B8', fontStyle: 'italic' }}>
                            No custom keywords added yet. Add some above to refine your search.
                        </span>
                    ) : (
                        keywords.map((kw) => (
                            <span
                                key={kw}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.45rem',
                                    background: '#F1F5F9',
                                    border: '1px solid #CBD5E1',
                                    color: '#1E293B',
                                    padding: '0.35rem 0.75rem',
                                    borderRadius: '6px',
                                    fontSize: '0.82rem',
                                    fontWeight: 600,
                                }}
                            >
                                <span>{kw}</span>
                                <button
                                    type="button"
                                    onClick={() => handleRemoveKeyword(kw)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        padding: 0,
                                        cursor: 'pointer',
                                        color: '#EF4444',
                                        display: 'flex',
                                        alignItems: 'center',
                                    }}
                                    title="Remove keyword"
                                >
                                    <X size={13} strokeWidth={2.5} />
                                </button>
                            </span>
                        ))
                    )}
                </div>
            </div>

            {/* Save Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: '#2563EB',
                        color: '#FFFFFF',
                        padding: '0.8rem 1.75rem',
                        borderRadius: '8px',
                        border: 'none',
                        fontSize: '0.92rem',
                        fontWeight: 700,
                        cursor: saving ? 'not-allowed' : 'pointer',
                        boxShadow: '0 2px 6px rgba(37, 99, 235, 0.25)',
                        opacity: saving ? 0.7 : 1,
                        transition: 'background-color 0.15s ease',
                    }}
                >
                    <Sparkles size={16} />
                    <span>{saving ? 'Saving Preferences...' : 'Save Preferences'}</span>
                </button>
            </div>

        </div>
    );
}