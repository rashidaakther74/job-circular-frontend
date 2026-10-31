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

    if (cleanLogo && !isValidUrl(cleanLogo)) {
      setFormMsg({ type: 'error', text: 'Logo URL must be a valid URL starting with http:// or https://' });
      return;
    }

    if (cleanWebsite && !isValidUrl(cleanWebsite)) {
      setFormMsg({ type: 'error', text: 'Website URL must be a valid URL starting with http:// or https://' });
      return;
    }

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

        {/* Header */}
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
              Taxonomy Management
            </span>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.35rem 0', letterSpacing: '-0.02em' }}>
              Organizations & Companies
            </h1>
            <p style={{ color: '#64748B', fontSize: '0.85rem', margin: 0 }}>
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
            🏢 View All Organizations ({organizations.length})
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
                {editingId ? 'Update Organization' : 'Create New Organization'}
              </h2>
              <p style={{ fontSize: '0.82rem', color: '#64748B', margin: 0 }}>
                {editingId ? 'Modify official organization records.' : 'Add a new recruiting institution or company.'}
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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.45rem' }}>
                  Logo URL (Optional)
                </label>
                <input
                  type="text"
                  placeholder="https://example.com/logo.png"
                  value={logo}
                  onChange={(e) => setLogo(e.target.value)}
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

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.45rem' }}>
                  Official Website (Optional)
                </label>
                <input
                  type="text"
                  placeholder="https://example.gov.bd"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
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
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.45rem' }}>
                Description (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Brief details about this organization..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '1px solid #CBD5E1',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  color: '#0F172A',
                  outline: 'none',
                  boxSizing: 'border-box',
                  resize: 'vertical',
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
                {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Create Organization'}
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

        {/* Modal / Drawer for Viewing All */}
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
                maxWidth: '820px',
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
              {/* Header */}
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
                    All Organizations ({organizations.length})
                  </h3>
                  <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.78rem', color: '#64748B' }}>
                    Manage or remove organizations registered on the platform.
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
                  placeholder="🔍 Search organization..."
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
                  <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>Loading organizations...</div>
                ) : filteredOrgs.length === 0 ? (
                  <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>No organizations found.</div>
                ) : (
                  <>
                    {/* Desktop & Tablet Table */}
                    <div className="modal-desktop-table">
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid #E2E8F0', color: '#64748B', backgroundColor: '#F8FAFC' }}>
                            <th style={{ padding: '0.75rem 0.85rem', fontWeight: 700, width: '40%' }}>Organization</th>
                            <th style={{ padding: '0.75rem 0.85rem', fontWeight: 700, width: '35%' }}>Website</th>
                            <th style={{ padding: '0.75rem 0.85rem', textAlign: 'right', fontWeight: 700, width: '25%' }}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredOrgs.map((org) => (
                            <tr key={org.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                              <td style={{ padding: '0.75rem 0.85rem', fontWeight: 700, color: '#0F172A' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                  {org.logo ? (
                                    <img
                                      src={org.logo}
                                      alt=""
                                      style={{ width: '24px', height: '24px', borderRadius: '4px', objectFit: 'contain', flexShrink: 0 }}
                                      onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                                    />
                                  ) : null}
                                  <span>{org.name}</span>
                                </div>
                              </td>
                              <td style={{ padding: '0.75rem 0.85rem', color: '#64748B' }}>
                                {org.website ? (
                                  <a href={org.website} target="_blank" rel="noreferrer" style={{ color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>
                                    Visit Link ↗
                                  </a>
                                ) : (
                                  '-'
                                )}
                              </td>
                              <td style={{ padding: '0.75rem 0.85rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                <div style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center', justifyContent: 'flex-end', flexWrap: 'nowrap' }}>
                                  <button
                                    onClick={() => handleEditClick(org)}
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
                                    onClick={() => handleDelete(org.id)}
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
                      {filteredOrgs.map((org) => (
                        <div
                          key={org.id}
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
                          <div style={{ minWidth: 0, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            {org.logo ? (
                              <img
                                src={org.logo}
                                alt=""
                                style={{ width: '28px', height: '28px', borderRadius: '6px', objectFit: 'contain', flexShrink: 0 }}
                                onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                              />
                            ) : null}
                            <div style={{ minWidth: 0 }}>
                              <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0F172A', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {org.name}
                              </span>
                              {org.website ? (
                                <a
                                  href={org.website}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{ fontSize: '0.75rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}
                                >
                                  Visit Website ↗
                                </a>
                              ) : null}
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '0.35rem', flexShrink: 0 }}>
                            <button
                              onClick={() => handleEditClick(org)}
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
                              onClick={() => handleDelete(org.id)}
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

              {/* Footer */}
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