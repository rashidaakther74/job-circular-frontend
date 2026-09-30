import Link from 'next/link';
import { Bookmark, PlusCircle, Search } from '@/components/common/Icons';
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '1.5rem',
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.35rem' }}>
            Saved Circulars & Bookmarks
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Notices you saved to apply or review before the deadline closes.
          </p>
        </div>

        <Link href="/circulars" className="btn btn-primary">
          <PlusCircle size={16} /> Explore Circulars
        </Link>
      </div>

      {bookmarks.length === 0 ? (
        <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <Bookmark size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            No Saved Circulars
          </h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 1.5rem auto' }}>
            Click the bookmark ribbon icon on any circular to save it to your candidate dashboard.
          </p>
          <Link href="/circulars" className="btn btn-primary">
            Browse Circulars
          </Link>
        </div>
      ) : (
        <div className="grid-responsive">
          {bookmarks.map((circ) => (
            <CircularCard key={circ.id} circular={circ} isBookmarked={true} />
          ))}
        </div>
      )}
    </div>
  );
}
