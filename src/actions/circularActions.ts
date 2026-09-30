'use server';

import { revalidatePath } from 'next/cache';
import { getAccessToken, getCurrentUser } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';

export async function createCircularAction(formData: FormData) {
  try {
    const user = await getCurrentUser();
    const token = await getAccessToken();

    if (!user || !token || (user.role !== 'ADMIN' && user.role !== 'EDITOR' && user.role !== 'PUBLISHER')) {
      return { success: false, error: 'Unauthorized. Admin or Editor role required.' };
    }

    const title = formData.get('title') as string;
    const organizationId = formData.get('organizationId') as string;
    const categoryId = formData.get('categoryId') as string;
    const educationLevelId = formData.get('educationLevelId') as string;
    const locationId = formData.get('locationId') as string;
    const vacancies = parseInt(formData.get('vacancies') as string, 10) || 1;
    const salary = formData.get('salary') as string;
    const experience = formData.get('experience') as string;
    const ageLimit = formData.get('ageLimit') as string;
    const applicationFee = formData.get('applicationFee') as string;
    const applicationDeadlineStr = formData.get('applicationDeadline') as string;
    const applicationUrl = (formData.get('applicationUrl') as string) || (formData.get('applicationLink') as string);
    const officialUrl = (formData.get('officialUrl') as string) || (formData.get('officialCircularUrl') as string);
    const description = formData.get('description') as string;
    const requirements = formData.get('requirements') as string;
    const responsibilities = formData.get('responsibilities') as string;
    const applicationProcess = formData.get('applicationProcess') as string;
    const featured = formData.get('featured') === 'true' || formData.get('isFeatured') === 'true';
    const status = (formData.get('status') as string) || 'PUBLISHED';

    if (!title || !organizationId || !categoryId || !educationLevelId || !locationId || !description || !applicationDeadlineStr) {
      return {
        success: false,
        error: 'Please fill in all required fields (Title, Organization, Category, Education, Location, Deadline, Description).',
      };
    }

    const deadline = new Date(applicationDeadlineStr).toISOString();

    const payload = {
      title: title.trim(),
      organizationId,
      description: description.trim(),
      requirements: requirements?.trim() || null,
      responsibilities: responsibilities?.trim() || null,
      applicationProcess: applicationProcess?.trim() || null,
      vacancy: vacancies,
      salary: salary?.trim() || null,
      experience: experience?.trim() || null,
      ageLimit: ageLimit?.trim() || null,
      applicationFee: applicationFee?.trim() || null,
      deadline,
      publishedAt: new Date().toISOString(),
      officialUrl: officialUrl?.trim() || undefined,
      applicationUrl: applicationUrl?.trim() || undefined,
      status: status as any,
      featured,
      categoryIds: [categoryId],
      educationLevelIds: [educationLevelId],
      locationIds: [locationId],
    };

    const res = await apiClient.createJob(payload, token);

    revalidatePath('/');
    revalidatePath('/circulars');
    revalidatePath('/admin');
    revalidatePath('/admin/circulars');

    return { success: true, slug: res.data?.slug || res.data?.id };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to create circular.' };
  }
}

export async function deleteCircularAction(id: string) {
  try {
    const token = await getAccessToken();
    if (!token) {
      return { success: false, error: 'Unauthorized.' };
    }

    await apiClient.deleteJob(id, token);

    revalidatePath('/');
    revalidatePath('/circulars');
    revalidatePath('/admin');
    revalidatePath('/admin/circulars');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to delete circular.' };
  }
}

export async function publishCircularAction(id: string) {
  try {
    const token = await getAccessToken();
    if (!token) return { success: false, error: 'Unauthorized.' };

    await apiClient.publishJob(id, token);
    revalidatePath('/');
    revalidatePath('/circulars');
    revalidatePath('/admin/circulars');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to publish circular.' };
  }
}

export async function unpublishCircularAction(id: string) {
  try {
    const token = await getAccessToken();
    if (!token) return { success: false, error: 'Unauthorized.' };

    await apiClient.unpublishJob(id, token);
    revalidatePath('/');
    revalidatePath('/circulars');
    revalidatePath('/admin/circulars');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to unpublish circular.' };
  }
}

export async function closeCircularAction(id: string) {
  try {
    const token = await getAccessToken();
    if (!token) return { success: false, error: 'Unauthorized.' };

    await apiClient.closeJob(id, token);
    revalidatePath('/');
    revalidatePath('/circulars');
    revalidatePath('/admin/circulars');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to close circular.' };
  }
}
