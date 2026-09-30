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

    const jobId = formData.get('circularId') as string || formData.get('jobId') as string;
    const rollNumber = (formData.get('rollNumber') as string) || '';
    const trackingNotes = (formData.get('trackingNotes') as string) || '';
    const status = (formData.get('status') as string) || 'APPLIED';
    const examDateStr = (formData.get('examDate') as string) || '';
    const admitCardUrl = (formData.get('admitCardUrl') as string) || '';

    if (!jobId) {
      return { success: false, error: 'Job circular ID is required.' };
    }

    const notesWithExtra = [
      rollNumber ? `Roll / User ID: ${rollNumber}` : '',
      admitCardUrl ? `Admit Card URL: ${admitCardUrl}` : '',
      trackingNotes,
    ]
      .filter(Boolean)
      .join(' | ');

    const examDate = examDateStr ? new Date(examDateStr).toISOString() : undefined;

    await apiClient.createApplication(
      {
        jobId,
        status,
        notes: notesWithExtra || undefined,
        examDate,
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

export async function updateTrackingStatusAction(
  applicationId: string,
  status: string,
  notes?: string,
  examDate?: string
) {
  try {
    const token = await getAccessToken();
    if (!token) {
      return { success: false, error: 'Authentication required.' };
    }

    await apiClient.updateApplication(
      applicationId,
      {
        status,
        notes,
        examDate: examDate ? new Date(examDate).toISOString() : undefined,
      },
      token
    );

    revalidatePath('/user');
    revalidatePath('/user/applications');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to update tracking status.' };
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
