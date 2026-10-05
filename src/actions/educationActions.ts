'use server';

import { apiClient } from '@/lib/api-client';
import { getAccessToken } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function createEducationAction(data: { name: string }) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const payload = {
            name: data.name.trim(),
        };

        const res = await apiClient.createEducationLevel(payload, token);
        revalidatePath('/admin/education-levels');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to create education level' };
    }
}

export async function updateEducationAction(id: string, data: { name: string }) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const payload = {
            name: data.name.trim(),
        };

        const res = await apiClient.updateEducationLevel(id, payload, token);
        revalidatePath('/admin/education-levels');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to update education level' };
    }
}

export async function deleteEducationAction(id: string) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const res = await apiClient.deleteEducationLevel(id, token);
        revalidatePath('/admin/education-levels');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to delete education level' };
    }
}