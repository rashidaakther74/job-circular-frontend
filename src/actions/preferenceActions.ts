'use server';

import { revalidatePath } from 'next/cache';
import { getAccessToken } from '@/lib/auth';
import { apiClient } from '@/lib/api-client';

// ইউজারের সেভ করা প্রেফারেন্স এবং সমস্ত ক্যাটাগরি আনা
export async function getPreferencesAction() {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'Authentication required' };
        }

        // ১. সমস্ত পাবলিক ক্যাটাগরি আনা
        const catRes = await apiClient.getCategories().catch(() => ({ data: [] }));
        const allCategories = catRes.data || [];

        // ২. ইউজারের সেভ করা প্রেফারেন্স আনা
        const prefRes = await apiClient.getUserPreferences(token).catch(() => null);

        // ব্যাকএন্ড রেসপন্স ডাটা ফরম্যাট হ্যান্ডলিং
        const prefData = (prefRes as any)?.data || prefRes || {};
        const categoryIds: string[] = prefData.categoryIds || prefData.categories?.map((c: any) => c.id || c) || [];
        const keywords: string[] = prefData.keywords || [];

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

// বাল্ক প্রেফারেন্স সেভ করা
export async function savePreferencesAction(categoryIds: string[], keywords: string[]) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'Please log in to save your preferences.' };
        }

        await apiClient.updateUserPreferences(
            {
                categoryIds,
                keywords,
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

// সিঙ্গেল কি-ওয়ার্ড ডিলিট করা
export async function deleteKeywordAction(keyword: string) {
    try {
        const token = await getAccessToken();
        if (!token) return { success: false, error: 'Authentication required' };

        await apiClient.removeKeyword(keyword, token);
        revalidatePath('/user/preferences');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message || 'Failed to delete keyword' };
    }
}