'use server';

import { revalidatePath } from 'next/cache';
import { getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';

export async function markAsAppliedAction(formData: FormData) {
  try {
    const token = await getAccessToken();
    if (!token) {
      return { success: false, error: 'Please log in to track your job application.' };
    }

    const jobId = (formData.get('circularId') as string) || (formData.get('jobId') as string);
    const applicationUsername = (formData.get('applicationUsername') as string) || '';
    const applicationPassword = (formData.get('applicationPassword') as string) || '';
    const rollNumber = (formData.get('rollNumber') as string) || '';
    const paymentTrxId = (formData.get('paymentTrxId') as string) || '';
    const examVenue = (formData.get('examVenue') as string) || '';
    const trackingNotes = (formData.get('trackingNotes') as string) || '';
    const status = (formData.get('status') as string) || 'APPLIED';
    const examDateStr = (formData.get('examDate') as string) || '';
    const admitCardUrl = (formData.get('admitCardUrl') as string) || '';

    if (!jobId) {
      return { success: false, error: 'Job circular ID is required.' };
    }

    const finalNotes = [
      examVenue ? `Venue: ${examVenue}` : '',
      trackingNotes
    ].filter(Boolean).join(' | ');

    const examDate = examDateStr ? new Date(examDateStr).toISOString() : undefined;

    await apiClient.createApplication(
      {
        jobId,
        applicationUsername: applicationUsername || undefined,
        applicationPassword: applicationPassword || undefined,
        rollNumber: rollNumber || undefined,
        admitCardUrl: admitCardUrl || undefined,
        paymentTrxId: paymentTrxId || undefined,
        examDate,
        notes: finalNotes || undefined,
        status,
      },
      token
    );

    revalidatePath('/user');
    revalidatePath('/user/applications');

    return { success: true, message: 'Saved to your personal application tracker!' };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to save application details.' };
  }
}

export async function updateTrackingStatusAction(formData: FormData) {
  try {
    const token = await getAccessToken();
    if (!token) {
      return { success: false, error: 'Authentication required.' };
    }

    const applicationId = formData.get('applicationId') as string;
    const applicationUsername = formData.get('applicationUsername') as string;
    const applicationPassword = formData.get('applicationPassword') as string;
    const rollNumber = formData.get('rollNumber') as string;
    const paymentTrxId = formData.get('paymentTrxId') as string;
    const admitCardUrl = formData.get('admitCardUrl') as string;
    const status = formData.get('status') as string;
    const notes = formData.get('notes') as string;
    const examDateStr = formData.get('examDate') as string;

    await apiClient.updateApplication(
      applicationId,
      {
        applicationUsername: applicationUsername || undefined,
        applicationPassword: applicationPassword || undefined,
        rollNumber: rollNumber || undefined,
        paymentTrxId: paymentTrxId || undefined,
        admitCardUrl: admitCardUrl || undefined,
        status: status || undefined,
        notes: notes || undefined,
        examDate: examDateStr ? new Date(examDateStr).toISOString() : undefined,
      },
      token
    );

    revalidatePath('/user');
    revalidatePath('/user/applications');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to update tracking details.' };
  }
}

export async function deleteTrackingAction(applicationId: string) {
  try {
    const token = await getAccessToken();
    if (!token) return { success: false, error: 'Authentication required.' };

    await apiClient.deleteApplication(applicationId, token);

    revalidatePath('/user');
    revalidatePath('/user/applications');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to delete application tracking.' };
  }
}