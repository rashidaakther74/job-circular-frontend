'use client';

import React, { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import { Category } from '@/types';
import {
  createCategoryAction,
  updateCategoryAction,
  deleteCategoryAction,
} from '@/actions/categoryActions';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // মডাল ও সার্চ ফিল্টার স্টেট
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // ফর্মের ফিল্ড স্টেট
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formMsg, setFormMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // ব্যাকএন্ড থেকে ক্যাটাগরি লিস্ট লোড করা
  const loadCategories = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await apiClient.getCategories();
      const list = (res?.data || []) as Category[];
      setCategories(list);
    } catch (err: any) {
      setError(err?.message || 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // ফর্ম সাবমিট হ্যান্ডলার
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSubmitting(true);
    setFormMsg(null);

    try {
      if (editingId) {
        // আপডেট অ্যাকশন কল
        const res = await updateCategoryAction(editingId, {
          name: name.trim(),
          description: description.trim() || undefined,
        });

        if (res.success) {
          setFormMsg({ type: 'success', text: 'Category updated successfully!' });
          resetForm();
          await loadCategories();
        } else {
          setFormMsg({ type: 'error', text: res.error || 'Update failed' });
        }
      } else {
        // তৈরি করার অ্যাকশন কল
        const res = await createCategoryAction({
          name: name.trim(),
          description: description.trim() || undefined,
        });

        if (res.success) {
          setFormMsg({ type: 'success', text: 'Category created successfully!' });
          resetForm();
          await loadCategories();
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

  // ক্যাটাগরি ডিলিট হ্যান্ডলার
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this category?')) return;

    try {
      const res = await deleteCategoryAction(id);
      if (res.success) {
        await loadCategories();
      } else {
        alert(res.error || 'Failed to delete category');
      }
    } catch (err: any) {
      alert(err?.message || 'Delete operation failed.');
    }
  };

  const handleEditClick = (cat: Category) => {
    setEditingId(cat.id);
    setName(cat.name);
    setDescription(cat.description || '');
    setIsModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setDescription('');
  };

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* টপ হেডার */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          background: 'var(--bg-card)',
          padding: '1.75rem 2rem',
          border: '1px solid var(--border-subtle)',
          marginBottom: '2rem',
          boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.03)',
        }}
      >
        <div>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: '#2563EB',
              background: 'var(--secondary-light)',
              padding: '0.25rem 0.6rem',
              borderRadius: '4px',
              display: 'inline-block',
              marginBottom: '0.5rem',
            }}
          >
            Taxonomy Management
          </span>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.35rem 0' }}>
            Job Categories
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0 }}>
            Create and organize taxonomy classifications for all published circulars.
          </p>
        </div>

        {/* মডাল ওপেন করার বাটন */}
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.4rem',
            background: '#0F172A',
            color: '#FFFFFF',
            fontWeight: 600,
            fontSize: '0.85rem',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.15)',
          }}
        >
          📂 View All Categories ({categories.length})
        </button>
      </div>

      {/* ক্রিয়েট ও এডিট ফর্ম কার্ড */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          padding: '2rem',
          boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.03)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.25rem 0' }}>
              {editingId ? 'Update Category' : 'Create New Category'}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
              {editingId ? 'Modify category parameters and save changes.' : 'Define a new taxonomy category for circular filtering.'}
            </p>
          </div>
          {editingId && (
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#D97706', background: '#FEF3C7', padding: '0.3rem 0.75rem', borderRadius: '4px' }}>
              Editing Mode
            </span>
          )}
        </div>

        {formMsg && (
          <div
            style={{
              padding: '0.85rem 1.25rem',
              marginBottom: '1.5rem',
              fontSize: '0.85rem',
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
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              Category Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Government, Banking, Software Development"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem 1rem',
                border: '1px solid var(--border-strong)',
                fontSize: '0.9rem',
                color: 'var(--text-primary)',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              Description (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="Provide a brief context or notes regarding this category..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem 1rem',
                border: '1px solid var(--border-strong)',
                fontSize: '0.9rem',
                color: 'var(--text-primary)',
                outline: 'none',
                boxSizing: 'border-box',
                resize: 'vertical',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '0.8rem 1.75rem',
                background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: '0.88rem',
                border: 'none',
                cursor: submitting ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
              }}
            >
              {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Create Category'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                style={{
                  padding: '0.8rem 1.5rem',
                  background: 'var(--bg-subtle)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-strong)',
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

      {/* পপআপ মডাল: View All Categories */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1rem',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '850px',
              maxHeight: '85vh',
              background: 'var(--bg-card)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
            }}
          >
            {/* মডাল হেডার */}
            <div
              style={{
                padding: '1.25rem 1.75rem',
                borderBottom: '1px solid var(--border-subtle)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  All Categories ({categories.length})
                </h3>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Search, review, edit, or delete existing categories.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>

            {/* সার্চ বক্স */}
            <div style={{ padding: '1rem 1.75rem', background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
              <input
                type="text"
                placeholder="🔍 Search category by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.65rem 1rem',
                  border: '1px solid var(--border-strong)',
                  fontSize: '0.85rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* ক্যাটাগরি টেবিল */}
            <div style={{ overflowY: 'auto', flex: 1, padding: '0 1.75rem' }}>
              {loading ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading categories...</div>
              ) : error ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: '#EF4444' }}>{error}</div>
              ) : filteredCategories.length === 0 ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No matching categories found.
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-secondary)' }}>
                      <th style={{ padding: '0.85rem 0.5rem', fontWeight: 700 }}>Name</th>
                      <th style={{ padding: '0.85rem 0.5rem', fontWeight: 700 }}>Description</th>
                      <th style={{ padding: '0.85rem 0.5rem', textAlign: 'right', fontWeight: 700 }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCategories.map((cat) => (
                      <tr key={cat.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                        <td style={{ padding: '0.85rem 0.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {cat.name}
                        </td>
                        <td style={{ padding: '0.85rem 0.5rem', color: 'var(--text-secondary)' }}>
                          {cat.description || '-'}
                        </td>
                        <td style={{ padding: '0.85rem 0.5rem', textAlign: 'right' }}>
                          <button
                            onClick={() => handleEditClick(cat)}
                            style={{
                              marginRight: '0.5rem',
                              padding: '0.35rem 0.7rem',
                              background: 'var(--secondary-light)',
                              color: '#2563EB',
                              border: '1px solid #DBEAFE',
                              cursor: 'pointer',
                              fontWeight: 600,
                              fontSize: '0.75rem',
                            }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(cat.id)}
                            style={{
                              padding: '0.35rem 0.7rem',
                              background: '#FEF2F2',
                              color: '#DC2626',
                              border: '1px solid #FEE2E2',
                              cursor: 'pointer',
                              fontWeight: 600,
                              fontSize: '0.75rem',
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* মডাল ক্লোজ ফুটার */}
            <div style={{ padding: '1rem 1.75rem', borderTop: '1px solid var(--border-subtle)', textAlign: 'right', background: 'var(--bg-subtle)' }}>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                style={{
                  padding: '0.6rem 1.25rem',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text-secondary)',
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
  );
}