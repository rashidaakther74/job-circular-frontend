'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, PlusCircle, Sparkles, Building2, Calendar, FileText, CheckCircle2 } from '@/components/common/Icons';
import { createCircularAction } from '@/actions/circularActions';
import { INITIAL_CATEGORIES } from '@/lib/data-store';
import confetti from 'canvas-confetti';

export default function PostNewCircularPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const res = await createCircularAction(formData);
    setLoading(false);

    if (res.success) {
      setSuccess(true);
      if (typeof window !== 'undefined') {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      }
      setTimeout(() => {
        router.push(`/circulars/${res.slug}`);
      }, 1500);
    } else {
      setError(res.error || 'Failed to post circular.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '1.5rem',
      }}>
        <Link href="/admin/circulars" className="btn btn-ghost btn-sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.2rem' }}>
            Publish New Job Circular
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Create and publish verified recruitment notices with official application links and notices.
          </p>
        </div>
      </div>

      {error && (
        <div style={{
          background: 'rgba(244, 63, 94, 0.1)',
          border: '1px solid rgba(244, 63, 94, 0.3)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem',
          color: '#FB7185',
        }}>
          {error}
        </div>
      )}

      {success ? (
        <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <div style={{
            width: '4rem',
            height: '4rem',
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.15)',
            color: '#10B981',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem auto',
          }}>
            <Sparkles size={36} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10B981', marginBottom: '0.5rem' }}>
            Job Circular Published Successfully!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Redirecting to public circular notice page...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', color: '#10B981' }}>
            1. Circular Basic Information
          </h2>

          <div className="form-group">
            <label className="form-label">Circular Title / Position Name *</label>
            <input
              type="text"
              name="title"
              required
              placeholder="e.g., Senior Officer & Officer (General) Recruitment Notice 2026"
              className="form-input"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Recruiting Organization / Ministry *</label>
              <input
                type="text"
                name="organizationName"
                required
                placeholder="e.g., Bangladesh Bank / Ministry of Finance"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Sector Type *</label>
              <select name="organizationType" className="form-select">
                <option value="GOVERNMENT">Government & Ministry</option>
                <option value="BANK">Banking Sector</option>
                <option value="PRIVATE">Private / Corporate</option>
                <option value="NGO">NGO & International Agency</option>
                <option value="SEMI_GOVERNMENT">Semi-Government</option>
                <option value="AUTONOMOUS">Autonomous Commission</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Job Category *</label>
              <select name="categoryName" className="form-select">
                {INITIAL_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Total Vacancies *</label>
              <input
                type="number"
                name="vacancies"
                required
                min="1"
                defaultValue="10"
                className="form-input"
              />
            </div>
          </div>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2rem 0 1.5rem 0', color: '#10B981' }}>
            2. Official Links & Application Deadlines
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Official Application Portal URL *</label>
              <input
                type="url"
                name="applicationLink"
                required
                placeholder="e.g., http://bpsc.teletalk.com.bd or https://erecruitment.bb.org.bd"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Application Closing Deadline *</label>
              <input
                type="datetime-local"
                name="applicationDeadline"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Official PDF Notice Link (Optional)</label>
              <input
                type="url"
                name="officialCircularUrl"
                placeholder="e.g., http://www.bpsc.gov.bd/notices/circular.pdf"
                className="form-input"
              />
            </div>
          </div>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2rem 0 1.5rem 0', color: '#10B981' }}>
            3. Eligibility, Fee & Salary Details
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Application Fee & Gateway</label>
              <input
                type="text"
                name="applicationFee"
                placeholder="e.g., BDT 200 via Teletalk SMS / Rocket"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Salary Range / Pay Scale</label>
              <input
                type="text"
                name="salaryRange"
                placeholder="e.g., Grade 9 (BDT 22,000 - 53,060)"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Age Limit</label>
              <input
                type="text"
                name="ageLimit"
                placeholder="e.g., 21 to 30 Years (32 for Quota)"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Job Location</label>
              <input
                type="text"
                name="location"
                defaultValue="Dhaka, Bangladesh"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label className="form-label">Educational Qualifications</label>
            <input
              type="text"
              name="educationRequirements"
              placeholder="e.g., 4-Year Bachelor Degree in any discipline with minimum CGPA 2.50"
              className="form-input"
            />
          </div>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2rem 0 1.5rem 0', color: '#10B981' }}>
            4. Detailed Circular Notice Text
          </h2>

          <div className="form-group">
            <label className="form-label">Circular Overview & Scope *</label>
            <textarea
              name="description"
              required
              placeholder="Full description of the recruitment notice..."
              className="form-textarea"
              style={{ minHeight: '120px' }}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Step-by-Step How to Apply Instructions</label>
            <textarea
              name="howToApply"
              placeholder="1. Visit portal URL... 2. Submit online form... 3. Pay fee via SMS..."
              className="form-textarea"
              style={{ minHeight: '100px' }}
            />
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            margin: '1.5rem 0',
            background: 'var(--bg-surface)',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
          }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input type="checkbox" name="isFeatured" value="true" style={{ accentColor: '#10B981' }} />
              <strong>Featured Circular</strong> (Display on Homepage Top)
            </label>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <Link href="/admin/circulars" className="btn btn-outline btn-lg" style={{ flex: 1 }}>
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg"
              style={{ flex: 2 }}
            >
              {loading ? 'Publishing Circular...' : 'Publish Job Circular'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
