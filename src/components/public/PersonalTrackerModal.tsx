'use client';

import { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, FileText, X, Sparkles, ExternalLink } from '@/components/common/Icons';
import { markAsAppliedAction } from '@/actions/trackerActions';
import confetti from 'canvas-confetti';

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
  const [rollNumber, setRollNumber] = useState('');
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
    formData.append('rollNumber', rollNumber);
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
        onClick={() => {
          setErrorMessage('');
          setIsOpen(true);
        }}
        className="btn btn-secondary btn-lg"
        style={{ width: '100%', gap: '0.6rem' }}
        aria-haspopup="dialog"
      >
        <CheckCircle2 size={19} /> Mark as Applied (Personal Tracker)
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
            maxWidth: '600px',
            position: 'relative',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-xl)',
            overflowY: 'auto',
            maxHeight: 'min(90dvh, 820px)',
          }}
            className="glass-card animate-fade-in tracker-modal"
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
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.4rem', zIndex: 1 }}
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
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  You can now track this job circular in your personal Candidate Dashboard.
                </p>
              </div>
            ) : (
              <div className="tracker-modal__content">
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
                  <h3 id="tracker-modal-title" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    Track Application Submission
                  </h3>
                </div>

                <div className="tracker-modal__job-summary">
                  <div className="tracker-modal__job-icon"><Briefcase size={19} /></div>
                  <div style={{ minWidth: 0 }}>
                    <div className="tracker-modal__eyebrow">Tracking circular</div>
                    <div className="tracker-modal__job-title">{circularTitle}</div>
                    {applicationLink && (
                      <a href={applicationLink} target="_blank" rel="noopener noreferrer" className="tracker-modal__portal-link">
                        Open application portal <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="tracker-modal__hint">
                  Save your application status and reminders here. This personal tracker does not submit an application for you.
                </p>

                {errorMessage && (
                  <div style={{
                    background: 'rgba(244, 63, 94, 0.1)',
                    border: '1px solid rgba(244, 63, 94, 0.3)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.75rem',
                    fontSize: '0.85rem',
                    color: '#FB7185',
                    marginBottom: '1rem',
                  }}>
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="tracker-modal__form">
                  <div className="form-group tracker-modal__field--wide">
                    <label className="form-label">Application Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="form-select"
                    >
                      <option value="APPLIED">Applied & Submitted</option>
                      <option value="EXAM_SCHEDULED">Exam Scheduled</option>
                      <option value="EXAM_COMPLETED">Exam Completed</option>
                      <option value="RESULT_PUBLISHED">Result Published</option>
                      <option value="SELECTED">Selected / Recommended</option>
                      <option value="SAVED">Saved in Plan</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">User ID / Roll Number / Application Serial</label>
                    <input
                      type="text"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      placeholder="e.g., BPSC-2026-98124 or Tel-98210"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Exam / Viva Date (If Announced)</label>
                    <input
                      type="date"
                      value={examDate}
                      onChange={(e) => setExamDate(e.target.value)}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group tracker-modal__field--wide">
                    <label className="form-label">Admit Card or Portal Link</label>
                    <input
                      type="url"
                      value={admitCardUrl}
                      onChange={(e) => setAdmitCardUrl(e.target.value)}
                      placeholder="https://teletalk.com.bd/admit"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Diary Notes / Payment Transaction ID</label>
                    <textarea
                      rows={2}
                      value={trackingNotes}
                      onChange={(e) => setTrackingNotes(e.target.value)}
                      placeholder="e.g., Paid via bKash TrxID 9K201FA. Exam center requested: Dhaka."
                      className="form-textarea"
                    />
                  </div>

                  <div className="tracker-modal__actions">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      disabled={loading}
                      className="btn btn-outline"
                      style={{ flex: 1 }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-primary"
                      style={{ flex: 2 }}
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
