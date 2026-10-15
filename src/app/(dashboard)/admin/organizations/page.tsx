'use client';

import React, { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import { Organization } from '@/types';
import {
  createOrganizationAction,
  updateOrganizationAction,
  deleteOrganizationAction,
} from '@/actions/organizationActions';

export default function OrganizationsPage() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal & Search
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Form Fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [logo, setLogo] = useState('');
  const [website, setWebsite] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formMsg, setFormMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // ব্যাকএন্ড সার্ভিস থেকে অর্গানাইজেশন ডেটা লোড
  const loadOrganizations = async () => {
    try {
      setLoading(true);
      const res = await apiClient.getOrganizations();

      const rawData = res?.data as any;
      const list = Array.isArray(rawData)
        ? rawData
        : Array.isArray(rawData?.organizations)
          ? rawData.organizations
          : [];

      setOrganizations(list);
    } catch (err: any) {
      setFormMsg({ type: 'error', text: err?.message || 'Failed to load organizations' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrganizations();
  }, []);

  // URL ফরম্যাট যাচাই করার হেল্পার
  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormMsg(null);

    const cleanName = name.trim();
    const cleanDesc = description.trim();
    const cleanLogo = logo.trim();
    const cleanWebsite = website.trim();

    if (!cleanName) {
      setFormMsg({ type: 'error', text: 'Organization name is required.' });
      return;
    }

    // ব্যাকএন্ড স্কিমার URL ভ্যালিডেশন চেক
    if (cleanLogo && !isValidUrl(cleanLogo)) {
      setFormMsg({ type: 'error', text: 'Logo URL must be a valid URL starting with http:// or https://' });
      return;
    }

    if (cleanWebsite && !isValidUrl(cleanWebsite)) {
      setFormMsg({ type: 'error', text: 'Website URL must be a valid URL starting with http:// or https://' });
      return;
    }

    // ফাঁকা স্ট্রিং ("") এর বদলে undefined পাঠানো যেন স্কিমা এরর না দেয়
    const payload = {
      name: cleanName,
      description: cleanDesc ? cleanDesc : undefined,
      logo: cleanLogo ? cleanLogo : undefined,
      website: cleanWebsite ? cleanWebsite : undefined,
    };

    setSubmitting(true);

    try {
      if (editingId) {
        const res = await updateOrganizationAction(editingId, payload);
        if (res.success) {
          setFormMsg({ type: 'success', text: 'Organization updated successfully!' });
          resetForm();
          await loadOrganizations();
        } else {
          setFormMsg({ type: 'error', text: res.error || 'Update failed' });
        }
      } else {
        const res = await createOrganizationAction(payload);
        if (res.success) {
          setFormMsg({ type: 'success', text: 'Organization created successfully!' });
          resetForm();
          await loadOrganizations();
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
    if (!confirm('Are you sure you want to delete this organization?')) return;

    try {
      const res = await deleteOrganizationAction(id);
      if (res.success) {
        await loadOrganizations();
      } else {
        alert(res.error || 'Failed to delete organization');
      }
    } catch (err: any) {
      alert(err?.message || 'Delete operation failed');
    }
  };

  const handleEditClick = (org: Organization) => {
    setEditingId(org.id);
    setName(org.name);
    setDescription(org.description || '');
    setLogo(org.logo || '');
    setWebsite(org.website || '');
    setIsModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setDescription('');
    setLogo('');
    setWebsite('');
  };

  const filteredOrgs = organizations.filter((org) =>
    org.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Header */}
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
            Organizations & Companies
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0 }}>
            Manage institutions, government bodies, and recruiting entities.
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
            background: '#0F172A',
            color: '#FFFFFF',
            fontWeight: 600,
            fontSize: '0.85rem',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.15)',
          }}
        >
          🏢 View All Organizations ({organizations.length})
        </button>
      </div>

      {/* Form Card */}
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
              {editingId ? 'Update Organization' : 'Create New Organization'}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
              {editingId ? 'Modify official organization records.' : 'Add a new recruiting institution or company.'}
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
              Organization Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Bangladesh Bank, Walton, Grameenphone"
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

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                Logo URL (Optional)
              </label>
              <input
                type="text"
                placeholder="https://example.com/logo.png"
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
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
                Official Website (Optional)
              </label>
              <input
                type="text"
                placeholder="https://example.gov.bd"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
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
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              Description (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="Brief details about this organization..."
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
              {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Create Organization'}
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

      {/* Modal / Drawer for Viewing All */}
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
                  All Organizations ({organizations.length})
                </h3>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Manage or remove organizations registered on the platform.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                style={{ background: 'transparent', border: 'none', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <div style={{ padding: '1rem 1.75rem', background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
              <input
                type="text"
                placeholder="🔍 Search organization..."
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

            <div style={{ overflowY: 'auto', flex: 1, padding: '0 1.75rem' }}>
              {loading ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading organizations...</div>
              ) : filteredOrgs.length === 0 ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No organizations found.</div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-secondary)' }}>
                      <th style={{ padding: '0.85rem 0.5rem', fontWeight: 700 }}>Organization</th>
                      <th style={{ padding: '0.85rem 0.5rem', fontWeight: 700 }}>Website</th>
                      <th style={{ padding: '0.85rem 0.5rem', textAlign: 'right', fontWeight: 700 }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrgs.map((org) => (
                      <tr key={org.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                        <td style={{ padding: '0.85rem 0.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {org.name}
                        </td>
                        <td style={{ padding: '0.85rem 0.5rem', color: 'var(--text-secondary)' }}>
                          {org.website ? (
                            <a href={org.website} target="_blank" rel="noreferrer" style={{ color: '#2563EB', textDecoration: 'none' }}>
                              Visit Link ↗
                            </a>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td style={{ padding: '0.85rem 0.5rem', textAlign: 'right' }}>
                          <button
                            onClick={() => handleEditClick(org)}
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
                            onClick={() => handleDelete(org.id)}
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