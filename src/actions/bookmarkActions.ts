'use server';

import { apiClient } from '@/lib/api-client';
import { getAccessToken } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function toggleBookmarkAction(jobId: string) {
  const token = await getAccessToken();

  if (!token) {
    return {
      success: false,
      error: 'Please log in to save circulars to your bookmarks.',
      isBookmarked: false,
    };
  }

  try {
    const res: any = await apiClient.toggleBookmark(jobId, token);
    const data = res?.data || res;

    revalidatePath('/user/bookmarks');
    revalidatePath('/circulars');

    return {
      success: true,
      isBookmarked: typeof data?.isBookmarked === 'boolean' ? data.isBookmarked : false,
      action: data?.action,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || 'Failed to toggle bookmark',
    };
  }
}