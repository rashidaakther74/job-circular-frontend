'use client';

import { useState } from 'react';
import { FileText, Download, ExternalLink, X, Printer, ZoomIn, ShieldCheck } from '@/components/common/Icons';

export default function OfficialNoticeModal({
  circularTitle,
  officialNoticeUrl,
  organizationName,
}: {
  circularTitle: string;
  officialNoticeUrl?: string;
  organizationName: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="btn btn-outline"
        style={{ width: '100%', gap: '0.5rem', borderColor: 'rgba(255, 255, 255, 0.2)' }}
      >
        <FileText size={17} /> View Official Circular Notice (PDF)
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
        }}>
          <div className="glass-card animate-fade-in" style={{
            width: '100%',
            maxWidth: '850px',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-strong)',
            overflow: 'hidden',
          }}>
            {/* Header */}
            <div style={{
              padding: '1.25rem 1.5rem',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}>
              <div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#10B981',
                  textTransform: 'uppercase',
                }}>
                  <ShieldCheck size={14} /> Official Verified Notice Document
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {organizationName} — Notice Preview
                </h3>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {officialNoticeUrl && (
                  <a
                    href={officialNoticeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                    download
                  >
                    <Download size={14} /> Download PDF
                  </a>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '0.4rem' }}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Document Body / Mock High-Fidelity Notice Viewer */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '2rem',
              background: '#0D1117',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}>
              <div style={{
                width: '100%',
                maxWidth: '680px',
                background: '#FFFFFF',
                color: '#1F2937',
                padding: '3rem 2.5rem',
                borderRadius: 'var(--radius-sm)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
                fontFamily: 'serif',
                lineHeight: 1.8,
              }}>
                <div style={{ textAlign: 'center', borderBottom: '2px solid #111827', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                  <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#111827', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                    {organizationName}
                  </h2>
                  <p style={{ fontSize: '0.9rem', color: '#4B5563', margin: '0.25rem 0' }}>
                    Government & Autonomous Recruitment Notice Board
                  </p>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#059669', marginTop: '0.5rem' }}>
                    MEMO NO: CP-CIRCULAR/2026/SEC-4 • OFFICIAL PUBLICATION
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#111827', marginBottom: '0.75rem', textDecoration: 'underline' }}>
                    {circularTitle}
                  </h4>
                  <p style={{ fontSize: '0.925rem', color: '#374151', textAlign: 'justify' }}>
                    Applications are hereby invited from qualified and eligible Bangladeshi citizens for appointment to the declared vacant positions under standard recruitment guidelines. Candidates must fulfill all criteria regarding age limits, educational qualifications, and quota allocations specified herein.
                  </p>
                </div>

                <div style={{
                  background: '#F3F4F6',
                  padding: '1rem',
                  borderRadius: '6px',
                  fontSize: '0.85rem',
                  color: '#1F2937',
                  marginBottom: '1.5rem',
                  border: '1px solid #E5E7EB',
                }}>
                  <div><strong>1. Application Window:</strong> Online form submission is open until official deadline.</div>
                  <div><strong>2. Verification:</strong> Incomplete or falsified documents will result in disqualification.</div>
                  <div><strong>3. Official Gateway:</strong> Form submission only via the designated online portal.</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #E5E7EB', paddingTop: '1.5rem', fontSize: '0.8rem', color: '#6B7280' }}>
                  <span>Official Notice Seal: Verified & Published</span>
                  <span>By Order of the Appointing Authority</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div style={{
              padding: '1rem 1.5rem',
              borderTop: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
            }}>
              <span>Official notice published for public career guidance.</span>
              <button onClick={() => window.print()} className="btn btn-ghost btn-sm">
                <Printer size={14} /> Print Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
