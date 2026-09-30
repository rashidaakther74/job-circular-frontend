'use server';

import { revalidatePath } from 'next/cache';
import { getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';

export async function toggleBookmarkAction(jobId: string, currentlyBookmarked = false) {
  try {
    const token = await getAccessToken();

    if (!token) {
      return { success: false, error: 'Please log in to save bookmarks.' };
    }

    if (currentlyBookmarked) {
      await apiClient.removeJobBookmark(jobId, token);
    } else {
      await apiClient.saveJobBookmark(jobId, token);
    }

    revalidatePath('/user');
    revalidatePath('/user/bookmarks');
    revalidatePath('/');
    revalidatePath('/circulars');

    return { success: true, isBookmarked: !currentlyBookmarked };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to update bookmark.' };
  }
}
