'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { toggleBookmarkInStore } from '@/lib/data-store';

export async function toggleBookmarkAction(circularId: string) {
  try {
    const user = await getCurrentUser();
    const userId = user ? user.id : 'user-demo';

    const isBookmarked = toggleBookmarkInStore(userId, circularId);

    try {
      if (isBookmarked) {
        await prisma.bookmark.create({
          data: { userId, circularId },
        });
      } else {
        await prisma.bookmark.deleteMany({
          where: { userId, circularId },
        });
      }
    } catch {
      // fallback
    }

    revalidatePath('/user/bookmarks');
    revalidatePath('/');
    revalidatePath('/circulars');

    return { success: true, isBookmarked };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
