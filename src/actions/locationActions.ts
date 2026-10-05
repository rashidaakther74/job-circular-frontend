'use server';

import { apiClient } from '@/lib/api-client';
import { getAccessToken } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function createLocationAction(data: { name: string }) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const payload = {
            name: data.name.trim(),
        };

        const res = await apiClient.createLocation(payload, token);
        revalidatePath('/admin/locations');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to create location' };
    }
}

export async function updateLocationAction(id: string, data: { name: string }) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const payload = {
            name: data.name.trim(),
        };

        const res = await apiClient.updateLocation(id, payload, token);
        revalidatePath('/admin/locations');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to update location' };
    }
}

export async function deleteLocationAction(id: string) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const res = await apiClient.deleteLocation(id, token);
        revalidatePath('/admin/locations');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to delete location' };
    }
}