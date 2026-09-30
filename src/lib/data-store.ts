import { apiClient } from './api-client';
import { Job, Category, Organization, ApplicationTracker, SavedJob } from '@/types';

export type CircularData = Job;

export async function getAllCirculars(filters?: {
  query?: string;
  category?: string;
  orgType?: string;
  isGovernment?: boolean;
  education?: string;
  location?: string;
  sort?: 'newest' | 'oldest' | 'deadline' | 'salary';
}): Promise<Job[]> {
  try {
    const res = await apiClient.getJobs({
      search: filters?.query,
      category: filters?.category,
      education: filters?.education,
      location: filters?.location,
      sort: filters?.sort,
    });
    return res.data || [];
  } catch (error) {
    console.error('Failed to fetch jobs from backend API:', error);
    return [];
  }
}

export async function getCircularBySlug(slug: string, token?: string): Promise<Job | null> {
  try {
    const res = await apiClient.getJobBySlug(slug, token);
    return res.data || null;
  } catch (error) {
    console.error(`Failed to fetch job slug ${slug}:`, error);
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await apiClient.getCategories();
    return res.data || [];
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    return [];
  }
}

export async function getOrganizations(): Promise<Organization[]> {
  try {
    const res = await apiClient.getOrganizations();
    return res.data || [];
  } catch (error) {
    console.error('Failed to fetch organizations:', error);
    return [];
  }
}

export async function getPersonalApplications(token?: string): Promise<ApplicationTracker[]> {
  if (!token) return [];
  try {
    const res = await apiClient.getUserApplications(undefined, token);
    return res.data || [];
  } catch (error) {
    console.error('Failed to fetch user applications:', error);
    return [];
  }
}

export async function getSavedBookmarks(token?: string): Promise<Job[]> {
  if (!token) return [];
  try {
    const res = await apiClient.getUserSavedJobs(undefined, token);
    return (res.data || []).map((saved) => saved.job).filter(Boolean);
  } catch (error) {
    console.error('Failed to fetch user saved jobs:', error);
    return [];
  }
}
