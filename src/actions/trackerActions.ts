'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { savePersonalApplication } from '@/lib/data-store';

export async function markAsAppliedAction(formData: FormData) {
  try {
    const user = await getCurrentUser();
    const userId = user ? user.id : 'user-demo';

    const circularId = formData.get('circularId') as string;
    const rollNumber = (formData.get('rollNumber') as string) || '';
    const trackingNotes = (formData.get('trackingNotes') as string) || '';
    const status = (formData.get('status') as string) || 'APPLIED';
    const examDate = (formData.get('examDate') as string) || '';
    const admitCardUrl = (formData.get('admitCardUrl') as string) || '';

    if (!circularId) {
      return { success: false, error: 'Circular ID is required.' };
    }

    savePersonalApplication({
      userId,
      circularId,
      rollNumber,
      trackingNotes,
      status,
      examDate,
      admitCardUrl,
    });

    try {
      await prisma.personalApplication.upsert({
        where: {
          userId_circularId: {
            userId,
            circularId,
          },
        },
        update: {
          rollNumber,
          trackingNotes,
          status,
          examDate: examDate ? new Date(examDate) : null,
          admitCardUrl,
        },
        create: {
          userId,
          circularId,
          rollNumber,
          trackingNotes,
          status,
          examDate: examDate ? new Date(examDate) : null,
          admitCardUrl,
        },
      });
    } catch {
      // runtime store fallback
    }

    revalidatePath('/user');
    revalidatePath('/user/applications');
    revalidatePath(`/circulars/${circularId}`);

    return { success: true, message: 'Saved to your personal application tracker!' };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to save application details.' };
  }
}

export async function updateTrackingStatusAction(
  circularId: string,
  status: string,
  notes?: string
) {
  try {
    const user = await getCurrentUser();
    const userId = user ? user.id : 'user-demo';

    savePersonalApplication({
      userId,
      circularId,
      status,
      trackingNotes: notes,
    });

    try {
      await prisma.personalApplication.updateMany({
        where: { userId, circularId },
        data: {
          status,
          ...(notes ? { trackingNotes: notes } : {}),
        },
      });
    } catch {
      // fallback
    }

    revalidatePath('/user');
    revalidatePath('/user/applications');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to update tracking status.' };
  }
}
