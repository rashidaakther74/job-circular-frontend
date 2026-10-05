'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/services/api';

interface Category {
  id: string;
  name: string;
  description?: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // ১. সব ক্যাটাগরি লোড করা (GET)
  const loadCategories = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await apiRequest('/categories', { method: 'GET' });
      const list = Array.isArray(res) ? res : res.data || [];
      setCategories(list);
    } catch (err: any) {
      setError(err.message || 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // ২. ফর্ম সাবমিট (নতুন ক্রিয়েট বা এডিট)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      setSubmitting(true);
      if (editingId) {
        // এডিট (PATCH)
        await apiRequest(`/categories/${editingId}`, {
          method: 'PATCH',
          body: JSON.stringify({ name, description }),
        });
      } else {
        // নতুন তৈরি (POST)
        await apiRequest('/categories', {
          method: 'POST',
          body: JSON.stringify({ name, description }),
        });
      }

      resetForm();
      await loadCategories();
    } catch (err: any) {
      alert(err.message || 'Action failed');
    } finally {
      setSubmitting(false);
    }
  };

  // ৩. ডিলিট করা (DELETE)
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      await apiRequest(`/categories/${id}`, { method: 'DELETE' });
      await loadCategories();
    } catch (err: any) {
      alert(err.message || 'Failed to delete category');
    }
  };

  const handleEditClick = (cat: Category) => {
    setEditingId(cat.id);
    setName(cat.name);
    setDescription(cat.description || '');
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setDescription('');
  };

  return (
    <div style={{ maxWidth: '950px' }}>

      {/* Title */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.5rem 0' }}>
          Category Management
        </h1>
        <p style={{ color: '#64748B', fontSize: '0.9rem', margin: 0 }}>
          Create, edit, and organize job categories for CareerPulse circulars.
        </p>
      </div>

      {/* Form Card */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', padding: '1.75rem', marginBottom: '2.5rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', marginTop: 0, marginBottom: '1.25rem' }}>
          {editingId ? 'Edit Category' : 'Create New Category'}
        </h3>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              Category Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Govt Job, Software Engineer"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #CBD5E1',
                fontSize: '0.9rem',
                outline: 'none',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              Description (Optional)
            </label>
            <input
              type="text"
              placeholder="Short description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #CBD5E1',
                fontSize: '0.9rem',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '0.7rem 1.5rem',
                background: '#2563EB',
                color: '#FFFFFF',
                border: 'none',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: '0.85rem',
              }}
            >
              {submitting ? 'Saving...' : editingId ? 'Update Category' : 'Create Category'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                style={{
                  padding: '0.7rem 1.5rem',
                  background: '#F1F5F9',
                  color: '#475569',
                  border: '1px solid #CBD5E1',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table Section */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid #E2E8F0', fontWeight: 800, color: '#0F172A' }}>
          All Categories ({categories.length})
        </div>

        {loading ? (
          <div style={{ padding: '2.5rem', textAlign: 'center', color: '#64748B' }}>Loading categories...</div>
        ) : error ? (
          <div style={{ padding: '2.5rem', textAlign: 'center', color: '#EF4444' }}>{error}</div>
        ) : categories.length === 0 ? (
          <div style={{ padding: '2.5rem', textAlign: 'center', color: '#64748B' }}>No categories created yet.</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                <th style={{ padding: '0.85rem 1rem', color: '#475569', fontWeight: 700 }}>Name</th>
                <th style={{ padding: '0.85rem 1rem', color: '#475569', fontWeight: 700 }}>Description</th>
                <th style={{ padding: '0.85rem 1rem', color: '#475569', fontWeight: 700, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: '#0F172A' }}>{cat.name}</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#64748B' }}>{cat.description || '-'}</td>
                  <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                    <button
                      onClick={() => handleEditClick(cat)}
                      style={{
                        marginRight: '0.5rem',
                        padding: '0.4rem 0.75rem',
                        background: '#EFF6FF',
                        color: '#2563EB',
                        border: '1px solid #DBEAFE',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.78rem',
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      style={{
                        padding: '0.4rem 0.75rem',
                        background: '#FEF2F2',
                        color: '#DC2626',
                        border: '1px solid #FEE2E2',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.78rem',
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

    </div>
  );
}