'use client';

import { useState } from 'react';
import { CheckCircle2, Calendar, FileText, X, Sparkles, ExternalLink } from '@/components/common/Icons';
import { markAsAppliedAction } from '@/actions/trackerActions';
import confetti from 'canvas-confetti';

export default function PersonalTrackerModal({
  circularId,
  circularTitle,
  applicationLink,
}: {
  circularId: string;
  circularTitle: string;
  applicationLink: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [rollNumber, setRollNumber] = useState('');
  const [trackingNotes, setTrackingNotes] = useState('');
  const [status, setStatus] = useState('APPLIED');
  const [examDate, setExamDate] = useState('');
  const [admitCardUrl, setAdmitCardUrl] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('circularId', circularId);
    formData.append('rollNumber', rollNumber);
    formData.append('trackingNotes', trackingNotes);
    formData.append('status', status);
    formData.append('examDate', examDate);
    formData.append('admitCardUrl', admitCardUrl);

    const res = await markAsAppliedAction(formData);
    setLoading(false);

    if (res.success) {
      setSuccess(true);
      if (typeof window !== 'undefined') {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
      }
      setTimeout(() => {
        setIsOpen(false);
        setSuccess(false);
      }, 2000);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="btn btn-secondary btn-lg"
        style={{ width: '100%', gap: '0.6rem' }}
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
        }}>
          <div className="glass-card animate-fade-in" style={{
            width: '100%',
            maxWidth: '520px',
            padding: '2rem',
            position: 'relative',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-strong)',
          }}>
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="btn btn-ghost btn-sm"
              style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', padding: '0.4rem' }}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {success ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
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
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#10B981' }}>
                  Saved to Your Application Diary!
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  You can now track this job circular in your personal Candidate Dashboard.
                </p>
              </div>
            ) : (
              <div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: '#10B981',
                    fontSize: '0.775rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '0.25rem',
                  }}>
                    <FileText size={14} /> Personal Tracking Diary
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Record Your Official Application
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.825rem', marginTop: '0.25rem' }}>
                    Keep track of your roll number, application fee SMS pin, and exam schedule for <strong>{circularTitle}</strong>.
                  </p>
                </div>

                {/* Important notice banner */}
                <div style={{
                  background: 'rgba(99, 102, 241, 0.1)',
                  border: '1px solid rgba(99, 102, 241, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem 1rem',
                  fontSize: '0.825rem',
                  color: 'var(--text-secondary)',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}>
                  <span>Applied on the official employer site?</span>
                  <a
                    href={applicationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      color: '#818CF8',
                      fontWeight: 600,
                    }}
                  >
                    Open Portal <ExternalLink size={12} />
                  </a>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">
                      Application Roll / User ID (Optional)
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g., BCS-948210 or User ID 7382"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Current Progress Stage</label>
                    <select
                      className="form-select"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="APPLIED">Submitted & Fee Paid</option>
                      <option value="EXAM_PENDING">Exam Scheduled / Waiting Admit Card</option>
                      <option value="VIVA_SCHEDULED">Viva / Interview Stage</option>
                      <option value="PASSED">Passed / Final Recommendation</option>
                      <option value="REJECTED">Not Selected</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Exam Date (If Announced)</label>
                    <input
                      type="date"
                      className="form-input"
                      value={examDate}
                      onChange={(e) => setExamDate(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Personal Notes / Remarks</label>
                    <textarea
                      className="form-textarea"
                      placeholder="Notes: Cadre choices, payment transaction ID, center preference..."
                      style={{ minHeight: '75px' }}
                      value={trackingNotes}
                      onChange={(e) => setTrackingNotes(e.target.value)}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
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
                      {loading ? 'Saving...' : 'Save to My Tracker'}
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
