import Link from 'next/link';
import { Bookmark, PlusCircle } from '@/components/common/Icons';
import { getCurrentUser, getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';
import CircularCard from '@/components/public/CircularCard';
import { redirect } from 'next/navigation';

export const revalidate = 0;

export default async function UserBookmarksPage() {
  const user = await getCurrentUser();
  const token = await getAccessToken();

  if (!user || !token) {
    redirect('/login?redirect=/user/bookmarks');
  }

  const res = await apiClient.getUserSavedJobs({ limit: 50 }, token).catch(() => ({ data: [] }));
  const savedEntries = res.data || [];
  const bookmarks = savedEntries.map((s) => s.job).filter(Boolean);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', width: '100%', maxWidth: '1050px' }}>

      {/* Header Section */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        paddingBottom: '1.25rem',
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div>
          <div style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#2563EB',
            marginBottom: '0.25rem',
          }}>
            Saved Notices
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.02em' }}>
            Saved Circulars & Bookmarks
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: '0.3rem 0 0 0' }}>
            Notices you saved to apply or review before the deadline closes.
          </p>
        </div>

        <Link
          href="/circulars"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.65rem 1.2rem',
            fontSize: '0.84rem',
            fontWeight: 700,
            color: '#FFFFFF',
            background: '#2563EB',
            borderRadius: '6px',
            textDecoration: 'none',
            boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)',
          }}
          className="hover:bg-blue-700 transition-colors"
        >
          <PlusCircle size={15} />
          <span>Explore Circulars</span>
        </Link>
      </div>

      {bookmarks.length === 0 ? (
        /* Clean Minimal Empty State */
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '12px',
          padding: '4rem 2rem',
          textAlign: 'center',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
        }}>
          <div style={{
            width: '3.5rem',
            height: '3.5rem',
            background: 'var(--secondary-light)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem auto',
            color: '#2563EB',
          }}>
            <Bookmark size={26} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>
            No Saved Circulars
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto 1.75rem auto', lineHeight: 1.6 }}>
            Click the bookmark ribbon icon on any circular notice across the portal to save it to your candidate dashboard.
          </p>
          <Link
            href="/circulars"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0.65rem 1.4rem',
              fontSize: '0.85rem',
              fontWeight: 700,
              color: '#FFFFFF',
              background: '#0F172A',
              borderRadius: '6px',
              textDecoration: 'none',
            }}
            className="hover:bg-blue-600 transition-colors"
          >
            Browse Circulars
          </Link>
        </div>
      ) : (
        /* Circulars Grid */
        <div className="grid-responsive" style={{ gap: '1.25rem' }}>
          {bookmarks.map((circ) => (
            <CircularCard key={circ.id} circular={circ} isBookmarked={true} />
          ))}
        </div>
      )}
    </div>
  );
}