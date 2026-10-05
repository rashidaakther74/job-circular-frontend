'use server';

import { apiClient } from '@/lib/api-client';
import { getAccessToken } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function createOrganizationAction(data: {
    name: string;
    description?: string;
    logo?: string;
    website?: string;
}) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const payload = {
            name: data.name,
            description: data.description || undefined,
            logo: data.logo || undefined,
            website: data.website || undefined,
        };

        const res = await apiClient.createOrganization(payload, token);
        revalidatePath('/admin/organizations');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to create organization' };
    }
}

export async function updateOrganizationAction(
    id: string,
    data: {
        name?: string;
        description?: string;
        logo?: string;
        website?: string;
    }
) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const payload = {
            name: data.name,
            description: data.description || undefined,
            logo: data.logo || undefined,
            website: data.website || undefined,
        };

        const res = await apiClient.updateOrganization(id, payload, token);
        revalidatePath('/admin/organizations');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to update organization' };
    }
}

export async function deleteOrganizationAction(id: string) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const res = await apiClient.deleteOrganization(id, token);
        revalidatePath('/admin/organizations');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to delete organization' };
    }
}