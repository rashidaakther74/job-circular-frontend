'use client';

import { useState, useEffect } from 'react';
import { Bookmark,} from '@/components/common/Icons';
import { toggleBookmarkAction } from '@/actions/bookmarkActions';
import confetti from 'canvas-confetti';
import { Loader2 } from 'lucide-react';

export default function BookmarkButton({
  circularId,
  initialBookmarked = false,
  variant = 'icon',
}: {
  circularId: string;
  initialBookmarked?: boolean;
  variant?: 'icon' | 'full';
}) {
  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsBookmarked(initialBookmarked);
  }, [initialBookmarked]);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (loading) return;

    setLoading(true);
    const previousState = isBookmarked;
    const optimisticState = !previousState;
    setIsBookmarked(optimisticState);

    if (optimisticState && typeof window !== 'undefined') {
      confetti({
        particleCount: 25,
        spread: 40,
        origin: { y: 0.8 },
      });
    }

    try {
      const res = await toggleBookmarkAction(circularId);

      if (res.success && typeof res.isBookmarked === 'boolean') {
        setIsBookmarked(res.isBookmarked);
      } else {
        setIsBookmarked(previousState);
        if (res.error?.toLowerCase().includes('log in')) {
          alert('Please log in to save circulars to your bookmarks.');
        }
      }
    } catch {
      setIsBookmarked(previousState);
    } finally {
      setLoading(false);
    }
  };

  if (variant === 'full') {
    return (
      <button
        type="button"
        onClick={handleToggle}
        disabled={loading}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.6rem',
          width: '100%',
          background: isBookmarked ? '#FEF3C7' : '#FFFFFF',
          border: isBookmarked ? '1.5px solid #F59E0B' : '1.5px solid #CBD5E1',
          color: isBookmarked ? '#92400E' : '#334155',
          padding: '0.85rem 1.25rem',
          borderRadius: '10px',
          fontWeight: 700,
          fontSize: '0.92rem',
          cursor: loading ? 'not-allowed' : 'pointer',
          boxSizing: 'border-box',
          transition: 'all 0.2s ease',
        }}
        aria-label={isBookmarked ? 'Saved to bookmarks' : 'Save circular'}
      >
        {loading ? (
          <Loader2 size={18} className="animate-spin" color={isBookmarked ? '#F59E0B' : '#64748B'} />
        ) : (
          <Bookmark
            size={18}
            fill={isBookmarked ? '#F59E0B' : 'none'}
            color={isBookmarked ? '#F59E0B' : '#64748B'}
          />
        )}
        <span>{isBookmarked ? 'Saved in Bookmarks' : 'Bookmark Circular'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={loading}
      style={{
        padding: '0.5rem',
        borderRadius: '8px',
        background: isBookmarked ? '#FEF3C7' : '#F1F5F9',
        border: isBookmarked ? '1px solid #FCD34D' : '1px solid #E2E8F0',
        color: isBookmarked ? '#D97706' : '#64748B',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: loading ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s ease',
      }}
      title={isBookmarked ? 'Remove Bookmark' : 'Bookmark this Circular'}
      aria-label="Bookmark"
    >
      {loading ? (
        <Loader2 size={17} className="animate-spin" color={isBookmarked ? '#D97706' : '#64748B'} />
      ) : (
        <Bookmark
          size={17}
          fill={isBookmarked ? '#D97706' : 'none'}
          color={isBookmarked ? '#D97706' : '#64748B'}
        />
      )}
    </button>
  );
}