'use server';

import { revalidatePath } from 'next/cache';
import { getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';

export async function getPreferencesAction() {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'Authentication required' };
        }

        const catRes = await apiClient.getCategories().catch(() => ({ data: [] }));
        const allCategories = catRes.data || [];

        const prefRes = await apiClient.getUserPreferences(token).catch(() => null);
        const prefData = (prefRes as any)?.data || prefRes || {};

        const rawCategoryIds = prefData.categoryIds || prefData.categories || [];
        const categoryIds = rawCategoryIds.map((c: any) =>
            typeof c === 'object' && c !== null ? String(c.id || c.categoryId) : String(c)
        );
        const keywords = prefData.keywords || [];

        return {
            success: true,
            data: {
                allCategories,
                categoryIds,
                keywords,
            },
        };
    } catch (error: any) {
        return { success: false, error: error.message || 'Failed to load preferences' };
    }
}

export async function savePreferencesAction(categoryIds: string[], keywords: string[]) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'Please log in to save your preferences.' };
        }

        await apiClient.updateUserPreferences(
            {
                categoryIds: Array.isArray(categoryIds) ? categoryIds : [],
                keywords: Array.isArray(keywords) ? keywords : [],
            },
            token
        );

        revalidatePath('/user/preferences');
        revalidatePath('/user');
        return { success: true, message: 'Preferences updated successfully!' };
    } catch (error: any) {
        return { success: false, error: error.message || 'Failed to update preferences.' };
    }
}

export async function deleteKeywordAction(keyword: string) {
    try {
        const token = await getAccessToken();
        if (!token) return { success: false, error: 'Authentication required' };

        await apiClient.removeKeyword(keyword, token);
        revalidatePath('/user/preferences');
        revalidatePath('/user');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message || 'Failed to delete keyword' };
    }
}