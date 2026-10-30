'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles } from '@/components/common/Icons';
import { createCircularAction } from '@/actions/circularActions';
import { Organization, Category, EducationLevel, Location } from '@/types';
import confetti from 'canvas-confetti';
import RichTextEditor from '@/components/common/RichTextEditor';

export default function CreateCircularForm({
  organizations,
  categories,
  educationLevels,
  locations,
}: {
  organizations: Organization[];
  categories: Category[];
  educationLevels: EducationLevel[];
  locations: Location[];
}) {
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

  if (success) {
    return (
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
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2.5rem' }}>
      {error && (
        <div style={{
          background: 'rgba(244, 63, 94, 0.1)',
          border: '1px solid rgba(244, 63, 94, 0.3)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem',
          color: '#FB7185',
          marginBottom: '1.5rem',
        }}>
          {error}
        </div>
      )}

      {/* 1. Basic Information */}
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
          <select name="organizationId" required className="form-select">
            <option value="">Select Organization</option>
            {organizations.map((org) => (
              <option key={org.id} value={org.id}>
                {org.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Job Category *</label>
          <select name="categoryId" required className="form-select">
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Minimum Education Level *</label>
          <select name="educationLevelId" required className="form-select">
            <option value="">Select Education Level</option>
            {educationLevels.map((edu) => (
              <option key={edu.id} value={edu.id}>
                {edu.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Primary Location / Region *</label>
          <select name="locationId" required className="form-select">
            <option value="">Select Location</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. Vacancies & Compensation */}
      <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2.5rem 0 1.5rem 0', color: '#10B981' }}>
        2. Vacancies, Remuneration & Criteria
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div className="form-group">
          <label className="form-label">Total Number of Vacancies</label>
          <input
            type="number"
            name="vacancies"
            defaultValue={1}
            min={1}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Salary / Pay Scale (Grade)</label>
          <input
            type="text"
            name="salary"
            placeholder="e.g., BDT 22,000 - 53,060 (Grade 9)"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Experience Requirement</label>
          <input
            type="text"
            name="experience"
            placeholder="e.g., Freshers eligible / 2-3 Years"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Age Limit</label>
          <input
            type="text"
            name="ageLimit"
            placeholder="e.g., 18 - 30 Years (32 for Quota)"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Application Fee (BDT)</label>
          <input
            type="text"
            name="applicationFee"
            placeholder="e.g., BDT 200 or Free"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Application Deadline *</label>
          <input
            type="date"
            name="applicationDeadline"
            required
            className="form-input"
          />
        </div>
      </div>

      {/* 3. Official Links & Gateways */}
      <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2.5rem 0 1.5rem 0', color: '#10B981' }}>
        3. Official Application Portals
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
        <div className="form-group">
          <label className="form-label">Online Application Link (Teletalk / Employer)</label>
          <input
            type="url"
            name="applicationUrl"
            placeholder="http://bpsc.teletalk.com.bd or https://jobs.example.com"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Official Circular Notice / Website URL</label>
          <input
            type="url"
            name="officialUrl"
            placeholder="http://www.bpsc.gov.bd/circular.pdf"
            className="form-input"
          />
        </div>
      </div>

      {/* 4. Full Notice Content (Rich Text Enabled) */}
      <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2.5rem 0 1.5rem 0', color: '#10B981' }}>
        4. Detailed Notice Content (Rich Text)
      </h2>

      <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label className="form-label">Job Overview & Circular Description *</label>
        <RichTextEditor
          name="description"
          placeholder="Detailed recruitment notice summary, overview of departments, exam terms..."
          minHeight="160px"
          required
        />
      </div>

      <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label className="form-label">Key Responsibilities (Optional)</label>
        <RichTextEditor
          name="responsibilities"
          placeholder="List job responsibilities, duties..."
          minHeight="120px"
        />
      </div>

      <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label className="form-label">Educational Qualifications & Requirements (Optional)</label>
        <RichTextEditor
          name="requirements"
          placeholder="Degrees, minimum divisions/CGPA, certifications..."
          minHeight="120px"
        />
      </div>

      <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label className="form-label">Eligibility, Quota & Age Terms (Optional)</label>
        <RichTextEditor
          name="eligibility"
          placeholder="District quotas, physical criteria, freedom fighter quota rules..."
          minHeight="120px"
        />
      </div>

      <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label className="form-label">Application Process & Payment Rules (Optional)</label>
        <RichTextEditor
          name="applicationProcess"
          placeholder="SMS payment format, photo dimensions (300x300), signature (300x80)..."
          minHeight="120px"
        />
      </div>

      {/* 5. Publishing Options */}
      <div style={{
        marginTop: '2rem',
        padding: '1.5rem',
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" name="featured" value="true" />
            <span style={{ fontWeight: 600 }}>Mark as Featured Circular</span>
          </label>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Status:</span>
            <select name="status" className="form-select" style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}>
              <option value="PUBLISHED">PUBLISHED (Live)</option>
              <option value="DRAFT">DRAFT (Saved)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary btn-lg"
          style={{ minWidth: '220px' }}
        >
          {loading ? 'Publishing...' : 'Publish Job Circular'}
        </button>
      </div>
    </form>
  );
}