import Link from 'next/link';
import { Bookmark, PlusCircle, Search } from '@/components/common/Icons';
import { getCurrentUser, getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';
import CircularCard from '@/components/public/CircularCard';
import { redirect } from 'next/navigation';
import { CheckCircle2, Clock } from 'lucide-react';

export const revalidate = 0;

interface PageProps {
  searchParams: Promise<{
    search?: string;
    status?: string;
  }>;
}

export default async function UserBookmarksPage({ searchParams }: PageProps) {
  const user = await getCurrentUser();
  const token = await getAccessToken();

  if (!user || !token) {
    redirect('/login?redirect=/user/bookmarks');
  }

  const { search = '', status = 'ALL' } = await searchParams;

  // ব্যাকএন্ডে কুয়েরি প্যারামস পাঠানো
  const queryParams: any = { limit: 50 };
  if (search) queryParams.search = search;
  if (status && status !== 'ALL') queryParams.status = status;

  const res = await apiClient.getUserSavedJobs(queryParams, token).catch(() => ({ data: [] }));
  const savedEntries = res.data || [];

  const filterTabs = [
    { label: 'All Saved', value: 'ALL' },
    { label: 'Active / Open', value: 'OPEN' },
    { label: 'Closing Soon', value: 'CLOSING_SOON' },
    { label: 'Expired', value: 'EXPIRED' },
  ];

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
        borderBottom: '1px solid var(--border-subtle, #E2E8F0)',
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
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: 0, letterSpacing: '-0.02em' }}>
            Saved Circulars & Bookmarks
          </h1>
          <p style={{ color: 'var(--text-secondary, #64748B)', fontSize: '0.88rem', margin: '0.3rem 0 0 0' }}>
            Filter, search, and manage circulars you saved before application deadlines close.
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

      {/* Search & Status Filters Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        background: 'var(--bg-card, #FFFFFF)',
        padding: '0.85rem 1rem',
        borderRadius: '10px',
        border: '1px solid var(--border-subtle, #E2E8F0)',
      }}>
        {/* Search Form */}
        <form method="GET" action="/user/bookmarks" style={{ display: 'flex', alignItems: 'center', flex: '1 1 260px', maxWidth: '380px', position: 'relative' }}>
          <input type="hidden" name="status" value={status} />
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Search saved circulars or organization..."
            style={{
              width: '100%',
              padding: '0.55rem 2.2rem 0.55rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid var(--border-strong, #CBD5E1)',
              fontSize: '0.82rem',
              background: 'var(--bg-subtle, #F8FAFC)',
              color: 'var(--text-primary, #0F172A)',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <button
            type="submit"
            style={{
              position: 'absolute',
              right: '0.6rem',
              background: 'transparent',
              border: 'none',
              color: '#64748B',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Search size={15} />
          </button>
        </form>

        {/* Status Filter Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
          {filterTabs.map((tab) => {
            const isActive = status === tab.value;
            const searchParamQuery = search ? `&search=${encodeURIComponent(search)}` : '';
            return (
              <Link
                key={tab.value}
                href={`/user/bookmarks?status=${tab.value}${searchParamQuery}`}
                style={{
                  fontSize: '0.78rem',
                  fontWeight: isActive ? 700 : 500,
                  padding: '0.4rem 0.75rem',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  background: isActive ? '#2563EB' : 'var(--bg-subtle, #F1F5F9)',
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary, #64748B)',
                  border: `1px solid ${isActive ? '#2563EB' : 'var(--border-subtle, #E2E8F0)'}`,
                  transition: 'all 0.15s ease',
                }}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>

      {savedEntries.length === 0 ? (
        /* Empty State */
        <div style={{
          background: 'var(--bg-card, #FFFFFF)',
          border: '1px solid var(--border-subtle, #E2E8F0)',
          borderRadius: '12px',
          padding: '4rem 2rem',
          textAlign: 'center',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
        }}>
          <div style={{
            width: '3.5rem',
            height: '3.5rem',
            background: '#EFF6FF',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem auto',
            color: '#2563EB',
          }}>
            <Bookmark size={26} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)', margin: '0 0 0.5rem 0' }}>
            {search || status !== 'ALL' ? 'No matching circulars found' : 'No Saved Circulars'}
          </h3>
          <p style={{ color: 'var(--text-secondary, #64748B)', fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto 1.75rem auto', lineHeight: 1.6 }}>
            {search || status !== 'ALL'
              ? 'Try adjusting your search keywords or switching filter status.'
              : 'Click the bookmark ribbon icon on any circular notice across the portal to save it here.'}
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
        /* Circulars Grid with Applied Status Badges */
        <div className="grid-responsive" style={{ gap: '1.25rem' }}>
          {savedEntries.map((entry: any) => {
            const circ = entry.job || entry;
            const isApplied = entry.isApplied || Boolean(entry.applicationStatus);
            const appStatus = entry.applicationStatus;

            return (
              <div key={entry.id || circ.id} style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
                {/* Application Status Badge on top of Card if already applied */}
                {isApplied && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '0.6rem',
                      right: '0.6rem',
                      zIndex: 10,
                      background: appStatus === 'EXAM_SCHEDULED' ? '#FEF3C7' : '#ECFDF5',
                      color: appStatus === 'EXAM_SCHEDULED' ? '#B45309' : '#047857',
                      border: `1px solid ${appStatus === 'EXAM_SCHEDULED' ? '#FCD34D' : '#A7F3D0'}`,
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '999px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
                    }}
                  >
                    {appStatus === 'EXAM_SCHEDULED' ? <Clock size={11} /> : <CheckCircle2 size={11} />}
                    <span>{appStatus ? appStatus.replace('_', ' ') : 'APPLIED'}</span>
                  </div>
                )}

                <CircularCard circular={circ} isBookmarked={true} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}