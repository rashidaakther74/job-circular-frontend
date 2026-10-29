'use client';

import { useEffect, useState } from 'react';
import { FileText, Download, ExternalLink, X, ShieldCheck } from '@/components/common/Icons';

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

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.6rem',
          width: '100%',
          background: '#F8FAFC',
          border: '1.5px solid #CBD5E1',
          color: '#334155',
          padding: '0.85rem 1.25rem',
          borderRadius: '10px',
          fontWeight: 700,
          fontSize: '0.92rem',
          cursor: 'pointer',
          boxSizing: 'border-box',
          transition: 'all 0.2s ease',
        }}
        aria-haspopup="dialog"
      >
        <FileText size={18} color="#2563EB" />
        <span>View Official Circular Notice (PDF)</span>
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
          padding: '1rem',
        }}
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div style={{
            width: '100%',
            maxWidth: '1100px',
            height: 'min(90dvh, 900px)',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
          }}
            className="glass-card animate-fade-in official-notice-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="official-notice-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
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
                <h3 id="official-notice-modal-title" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.2rem 0 0 0' }}>
                  {organizationName} — Official Notice
                </h3>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {officialNoticeUrl && (
                  <>
                    <a
                      href={officialNoticeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm official-notice-modal__download"
                      download
                    >
                      <Download size={14} /> Download PDF
                    </a>
                    <a
                      href={officialNoticeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm official-notice-modal__open"
                      aria-label="Open official notice in a new tab"
                    >
                      <ExternalLink size={15} />
                    </a>
                  </>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '0.4rem' }}
                  aria-label="Close official notice"
                  title="Close notice"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Viewer */}
            <div style={{
              flex: 1,
              minHeight: 0,
              background: 'var(--bg-main)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}>
              {officialNoticeUrl ? (
                <iframe
                  src={officialNoticeUrl}
                  title={`Official notice PDF for ${circularTitle}`}
                  className="official-notice-modal__viewer"
                />
              ) : (
                <div className="official-notice-modal__empty">
                  <FileText size={32} />
                  <strong>Official notice file unavailable</strong>
                  <span>No PDF or notice URL has been provided for this circular.</span>
                </div>
              )}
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
              <span>{circularTitle}</span>
              <button onClick={() => setIsOpen(false)} className="btn btn-outline btn-sm">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}