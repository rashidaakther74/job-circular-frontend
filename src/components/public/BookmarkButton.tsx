'use client';

import { useState, useEffect } from 'react';
import { Bookmark } from '@/components/common/Icons';
import { toggleBookmarkAction } from '@/actions/bookmarkActions';
import confetti from 'canvas-confetti';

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
    const prevStatus = isBookmarked;
    const newStatus = !prevStatus;
    setIsBookmarked(newStatus);

    if (newStatus && typeof window !== 'undefined') {
      confetti({
        particleCount: 25,
        spread: 40,
        origin: { y: 0.8 },
      });
    }

    try {
      const res = await toggleBookmarkAction(circularId, prevStatus);
      if (!res.success) {
        setIsBookmarked(prevStatus); // rollback
        if (res.error?.toLowerCase().includes('log in')) {
          alert('Please log in to save circulars to your bookmarks.');
        }
      }
    } catch {
      setIsBookmarked(prevStatus); // rollback
    } finally {
      setLoading(false);
    }
  };

  if (variant === 'full') {
    return (
      <button
        onClick={handleToggle}
        disabled={loading}
        className={`btn ${isBookmarked ? 'btn-primary' : 'btn-outline'}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
        aria-label={isBookmarked ? 'Saved to bookmarks' : 'Save circular'}
      >
        <Bookmark
          size={16}
          fill={isBookmarked ? '#FFFFFF' : 'none'}
          color={isBookmarked ? '#FFFFFF' : 'currentColor'}
        />
        <span>{isBookmarked ? 'Saved in Bookmarks' : 'Bookmark Circular'}</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className="btn btn-ghost btn-sm"
      style={{
        padding: '0.45rem',
        borderRadius: 'var(--radius-md)',
        background: isBookmarked ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.05)',
        border: `1px solid ${isBookmarked ? 'rgba(16, 185, 129, 0.4)' : 'var(--border-subtle)'}`,
        color: isBookmarked ? '#10B981' : 'var(--text-secondary)',
      }}
      title={isBookmarked ? 'Remove Bookmark' : 'Bookmark this Circular'}
      aria-label="Bookmark"
    >
      <Bookmark
        size={17}
        fill={isBookmarked ? '#10B981' : 'none'}
        color={isBookmarked ? '#10B981' : 'currentColor'}
      />
    </button>
  );
}
