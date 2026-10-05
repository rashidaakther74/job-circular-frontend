'use server';

import { apiClient } from '@/lib/api-client';
import { getAccessToken } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

// ১. নতুন ক্যাটাগরি তৈরি করার সার্ভার অ্যাকশন
export async function createCategoryAction(data: { name: string; description?: string }) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const res = await apiClient.createCategory(data, token);
        revalidatePath('/admin/categories');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to create category' };
    }
}

// ২. ক্যাটাগরি আপডেট করার সার্ভার অ্যাকশন
export async function updateCategoryAction(
    id: string,
    data: { name?: string; description?: string }
) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const res = await apiClient.updateCategory(id, data, token);
        revalidatePath('/admin/categories');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to update category' };
    }
}

// ৩. ক্যাটাগরি ডিলিট করার সার্ভার অ্যাকশন
export async function deleteCategoryAction(id: string) {
    try {
        const token = await getAccessToken();
        if (!token) {
            return { success: false, error: 'User is not authenticated. Please log in.' };
        }

        const res = await apiClient.deleteCategory(id, token);
        revalidatePath('/admin/categories');
        return { success: true, data: res.data };
    } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to delete category' };
    }
}