'use client';

import { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, FileText, X, Sparkles, ExternalLink, MapPin } from '@/components/common/Icons';
import { markAsAppliedAction } from '@/actions/trackerActions';
import confetti from 'canvas-confetti';
import { Hash, Key, CreditCard, User, Eye, EyeOff } from 'lucide-react';

export default function PersonalTrackerModal({
  circularId,
  circularTitle,
  applicationLink,
}: {
  circularId: string;
  circularTitle: string;
  applicationLink?: string | null;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Form States
  const [applicationUsername, setApplicationUsername] = useState('');
  const [applicationPassword, setApplicationPassword] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [paymentTrxId, setPaymentTrxId] = useState('');
  const [examVenue, setExamVenue] = useState('');
  const [trackingNotes, setTrackingNotes] = useState('');
  const [status, setStatus] = useState('APPLIED');
  const [examDate, setExamDate] = useState('');
  const [admitCardUrl, setAdmitCardUrl] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !loading) setIsOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    const formData = new FormData();
    formData.append('circularId', circularId);
    formData.append('applicationUsername', applicationUsername);
    formData.append('applicationPassword', applicationPassword);
    formData.append('rollNumber', rollNumber);
    formData.append('paymentTrxId', paymentTrxId);
    formData.append('examVenue', examVenue);
    formData.append('trackingNotes', trackingNotes);
    formData.append('status', status);
    formData.append('examDate', examDate);
    formData.append('admitCardUrl', admitCardUrl);

    try {
      const res = await markAsAppliedAction(formData);

      if (res.success) {
        setSuccess(true);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
        setTimeout(() => {
          setIsOpen(false);
          setSuccess(false);
        }, 2000);
      } else {
        setErrorMessage(res.error || 'Failed to save application');
      }
    } catch (error) {
      console.error('Failed to save application tracker entry:', error);
      setErrorMessage('Could not save your tracker entry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setErrorMessage('');
          setIsOpen(true);
        }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.6rem',
          width: '100%',
          background: '#F0FDF4',
          border: '1.5px solid #86EFAC',
          color: '#166534',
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
        <CheckCircle2 size={18} color="#16A34A" />
        <span>Mark as Applied (Personal Tracker)</span>
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
        }}
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !loading) setIsOpen(false);
          }}
        >
          <div style={{
            width: '100%',
            maxWidth: '620px',
            position: 'relative',
            background: 'var(--bg-surface, #FFFFFF)',
            border: '1px solid var(--border-strong, #E2E8F0)',
            borderRadius: '16px',
            overflowY: 'auto',
            maxHeight: 'min(90dvh, 850px)',
          }}
            className="tracker-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tracker-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              disabled={loading}
              className="btn btn-ghost btn-sm"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.4rem', zIndex: 1, border: 'none', background: 'transparent', cursor: 'pointer' }}
              aria-label="Close modal"
              title="Close tracker"
            >
              <X size={20} />
            </button>

            {success ? (
              <div style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
                <div style={{
                  width: '3.5rem',
                  height: '3.5rem',
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.15)',
                  color: '#10B981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem auto',
                }}>
                  <Sparkles size={32} />
                </div>
                <h3 id="tracker-modal-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#10B981' }}>
                  Saved to Your Application Diary!
                </h3>
                <p style={{ color: 'var(--text-secondary, #64748B)', fontSize: '0.9rem' }}>
                  You can now track this job circular in your personal Candidate Dashboard.
                </p>
              </div>
            ) : (
              <div style={{ padding: '1.75rem' }}>
                <div style={{ marginBottom: '1.25rem', paddingRight: '2.5rem' }}>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#10B981',
                    textTransform: 'uppercase',
                    marginBottom: '0.35rem',
                  }}>
                    <FileText size={14} /> Candidate Tracker & Diary
                  </div>
                  <h3 id="tracker-modal-title" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: 0 }}>
                    Track Application Submission
                  </h3>
                </div>

                <div style={{
                  background: 'var(--bg-subtle, #F8FAFC)',
                  padding: '1rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border-subtle, #E2E8F0)',
                  display: 'flex',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                }}>
                  <div style={{ color: '#10B981' }}><Briefcase size={20} /></div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #94A3B8)', textTransform: 'uppercase', fontWeight: 700 }}>Tracking circular</div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary, #0F172A)' }}>{circularTitle}</div>
                    {applicationLink && (
                      <a href={applicationLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.78rem', color: '#2563EB', marginTop: '0.25rem', textDecoration: 'none' }}>
                        Open application portal <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>

                {errorMessage && (
                  <div style={{
                    background: 'rgba(244, 63, 94, 0.1)',
                    border: '1px solid rgba(244, 63, 94, 0.3)',
                    borderRadius: '8px',
                    padding: '0.75rem',
                    fontSize: '0.85rem',
                    color: '#FB7185',
                    marginBottom: '1rem',
                  }}>
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                  {/* Status Selection */}
                  <div className="form-group">
                    <label style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.35rem', display: 'block', color: '#334155' }}>Application Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}
                    >
                      <option value="SAVED">SAVED (Saved in Plan)</option>
                      <option value="APPLIED">APPLIED (Applied & Submitted)</option>
                      <option value="EXAM_SCHEDULED">EXAM_SCHEDULED (Exam Scheduled)</option>
                      <option value="EXAM_COMPLETED">EXAM_COMPLETED (Exam Completed)</option>
                      <option value="RESULT_PUBLISHED">RESULT_PUBLISHED (Result Published)</option>
                      <option value="SELECTED">SELECTED (Selected / Recommended)</option>
                      <option value="REJECTED">REJECTED (Not Selected)</option>
                    </select>
                  </div>

                  {/* Portal Username & Password (with Toggle Eye) */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <div className="form-group">
                      <label style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#334155' }}>
                        <User size={13} color="#2563EB" /> Portal Username / ID
                      </label>
                      <input
                        type="text"
                        value={applicationUsername}
                        onChange={(e) => setApplicationUsername(e.target.value)}
                        placeholder="e.g., BPSC-USER-98210"
                        style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}
                      />
                    </div>

                    <div className="form-group">
                      <label style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#334155' }}>
                        <Key size={13} color="#D97706" /> Portal Password
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={applicationPassword}
                          onChange={(e) => setApplicationPassword(e.target.value)}
                          placeholder="Secret Pass"
                          style={{ width: '100%', padding: '0.6rem 2.2rem 0.6rem 0.6rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            position: 'absolute',
                            right: '0.6rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#64748B',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Roll Number & Payment Trx ID */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <div className="form-group">
                      <label style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#334155' }}>
                        <Hash size={13} color="#2563EB" /> Exam Roll Number
                      </label>
                      <input
                        type="text"
                        value={rollNumber}
                        onChange={(e) => setRollNumber(e.target.value)}
                        placeholder="e.g., 504921"
                        style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}
                      />
                    </div>

                    <div className="form-group">
                      <label style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#334155' }}>
                        <CreditCard size={13} color="#059669" /> Payment Trx ID
                      </label>
                      <input
                        type="text"
                        value={paymentTrxId}
                        onChange={(e) => setPaymentTrxId(e.target.value)}
                        placeholder="e.g., BLX982312K"
                        style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}
                      />
                    </div>
                  </div>

                  {/* Dates & Exam Venue */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <div className="form-group">
                      <label style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.35rem', display: 'block', color: '#334155' }}>Exam Date & Time</label>
                      <input
                        type="datetime-local"
                        value={examDate}
                        onChange={(e) => setExamDate(e.target.value)}
                        style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}
                      />
                    </div>

                    <div className="form-group">
                      <label style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#334155' }}>
                        <MapPin size={13} color="#6366F1" /> Exam Venue
                      </label>
                      <input
                        type="text"
                        value={examVenue}
                        onChange={(e) => setExamVenue(e.target.value)}
                        placeholder="e.g., Dhaka College Centre"
                        style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}
                      />
                    </div>
                  </div>

                  {/* Admit Card Link */}
                  <div className="form-group">
                    <label style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.35rem', display: 'block', color: '#334155' }}>Admit Card / Slip URL</label>
                    <input
                      type="url"
                      value={admitCardUrl}
                      onChange={(e) => setAdmitCardUrl(e.target.value)}
                      placeholder="https://teletalk.gov.bd/admit/504921.pdf"
                      style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}
                    />
                  </div>

                  {/* Notes */}
                  <div className="form-group">
                    <label style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.35rem', display: 'block', color: '#334155' }}>Personal Notes</label>
                    <textarea
                      rows={2}
                      value={trackingNotes}
                      onChange={(e) => setTrackingNotes(e.target.value)}
                      placeholder="e.g., Preliminary exam instructions..."
                      style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box', resize: 'vertical' }}
                    />
                  </div>

                  {/* Modal Actions */}
                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      disabled={loading}
                      style={{ flex: 1, padding: '0.7rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontWeight: 600, cursor: 'pointer' }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      style={{ flex: 2, padding: '0.7rem', borderRadius: '8px', border: 'none', background: '#2563EB', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
                    >
                      {loading ? 'Saving...' : 'Save in My Diary'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}