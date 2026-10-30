import {
  Job,
  Category,
  Organization,
  EducationLevel,
  Location,
  ApplicationTracker,
  SavedJob,
  ApiResponse,
  AdminAnalyticsOverview,
  JobFilters,
  User,
} from '@/types';

const API_BASE_URL =
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:5000/api/v1';

export class ApiError extends Error {
  statusCode: number;
  errors?: Record<string, string> | unknown[];

  constructor(message: string, statusCode: number, errors?: Record<string, string> | unknown[]) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

interface RequestOptions extends RequestInit {
  token?: string;
  params?: Record<string, string | number | boolean | string[] | undefined>;
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { token, params, headers, ...customConfig } = options;

  let url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          searchParams.append(key, value.join(','));
        } else {
          searchParams.append(key, String(value));
        }
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += (url.includes('?') ? '&' : '?') + queryString;
    }
  }

  const reqHeaders: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...headers,
  };

  try {
    const response = await fetch(url, {
      headers: reqHeaders,
      cache: customConfig.cache || 'no-store',
      ...customConfig,
    });

    const data: ApiResponse<T> = await response.json().catch(() => ({
      success: false,
      message: 'Failed to parse JSON response',
    }));

    if (!response.ok || data.success === false) {
      throw new ApiError(
        data.message || `Request failed with status ${response.status}`,
        response.status,
        data.errors
      );
    }

    return data as unknown as T;
  } catch (error: any) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      error?.message || 'Network error occurred while contacting backend API',
      500
    );
  }
}

export const apiClient = {
  // ==========================================
  // === PUBLIC JOBS & CIRCULARS ===
  // ==========================================
  async getJobs(filters?: JobFilters, token?: string) {
    return request<ApiResponse<Job[]>>('/jobs', {
      params: filters as Record<string, any>,
      token,
    });
  },

  async getJobBySlug(slug: string, token?: string) {
    return request<ApiResponse<Job>>(`/jobs/${encodeURIComponent(slug)}`, {
      token,
    });
  },

  async getRelatedJobs(id: string) {
    return request<ApiResponse<Job[]>>(`/jobs/${id}/related`);
  },

  // ==========================================
  // === PUBLIC TAXONOMY (DROPDOWNS) ===
  // ==========================================
  async getCategories() {
    return request<ApiResponse<Category[]>>('/categories');
  },

  async getCategoryBySlug(slug: string) {
    return request<ApiResponse<Category>>(`/categories/${encodeURIComponent(slug)}`);
  },

  async getOrganizations(params?: { page?: number; limit?: number; search?: string }) {
    return request<ApiResponse<Organization[]>>('/organizations', {
      params,
    });
  },

  async getOrganizationBySlug(slug: string) {
    return request<ApiResponse<Organization>>(`/organizations/${encodeURIComponent(slug)}`);
  },

  async getOrganizationJobs(slug: string, params?: { page?: number; limit?: number }) {
    return request<ApiResponse<Job[]>>(`/organizations/${encodeURIComponent(slug)}/jobs`, {
      params,
    });
  },

  async getEducationLevels() {
    return request<ApiResponse<EducationLevel[]>>('/education-levels');
  },

  async getLocations() {
    return request<ApiResponse<Location[]>>('/locations');
  },

  // ==========================================
  // === BOOKMARKS ===
  // ==========================================
  async saveJobBookmark(jobId: string, token: string) {
    return request<ApiResponse<{ userId: string; jobId: string }>>(`/jobs/${jobId}/bookmark`, {
      method: 'POST',
      token,
    });
  },

  async removeJobBookmark(jobId: string, token: string) {
    return request<ApiResponse<{ removed: boolean }>>(`/jobs/${jobId}/bookmark`, {
      method: 'DELETE',
      token,
    });
  },

  async getUserSavedJobs(params?: { page?: number; limit?: number }, token?: string) {
    return request<ApiResponse<SavedJob[]>>('/users/me/saved-jobs', {
      params,
      token,
    });
  },

  // ==========================================
  // === USER APPLICATIONS (DIARY / TRACKER) ===
  // ==========================================
  async getUserApplications(
    params?: { page?: number; limit?: number; search?: string },
    token?: string
  ) {
    return request<ApiResponse<ApplicationTracker[]>>('/applications', {
      params,
      token,
    });
  },

  async getApplicationById(id: string, token: string) {
    return request<ApiResponse<ApplicationTracker>>(`/applications/${id}`, {
      token,
    });
  },

  async createApplication(
    data: {
      jobId: string;
      applicationUsername?: string;
      applicationPassword?: string;
      rollNumber?: string;
      admitCardUrl?: string;
      paymentTrxId?: string;
      examDate?: string;
      notes?: string;
      status?: string;
    },
    token: string
  ) {
    return request<ApiResponse<ApplicationTracker>>('/applications', {
      method: 'POST',
      body: JSON.stringify(data),
      token,
    });
  },

  async updateApplication(
    id: string,
    data: {
      applicationUsername?: string;
      applicationPassword?: string;
      rollNumber?: string;
      admitCardUrl?: string;
      paymentTrxId?: string;
      examDate?: string;
      notes?: string;
      status?: string;
    },
    token: string
  ) {
    return request<ApiResponse<ApplicationTracker>>(`/applications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
      token,
    });
  },

  async deleteApplication(id: string, token: string) {
    return request<ApiResponse<{ id: string; deleted: boolean }>>(`/applications/${id}`, {
      method: 'DELETE',
      token,
    });
  },

  // ==========================================
  // === USER PERSONALIZATION & PREFERENCES ===
  // ==========================================
  async getUserPreferences(token: string) {
    return request<ApiResponse<{ categoryIds: string[]; keywords: string[] }>>(
      '/users/me/preferences',
      { token }
    );
  },

  async updateUserPreferences(
    data: { categoryIds: string[]; keywords: string[] },
    token: string
  ) {
    return request<ApiResponse<{ categoryIds: string[]; keywords: string[] }>>(
      '/users/me/preferences',
      {
        method: 'PUT',
        body: JSON.stringify(data),
        token,
      }
    );
  },

  async addKeyword(keyword: string, token: string) {
    return request<ApiResponse<{ keywords: string[] }>>('/users/me/keywords', {
      method: 'POST',
      body: JSON.stringify({ keyword }),
      token,
    });
  },

  async removeKeyword(keyword: string, token: string) {
    return request<ApiResponse<{ keywords: string[] }>>('/users/me/keywords', {
      method: 'DELETE',
      body: JSON.stringify({ keyword }),
      token,
    });
  },

  async getPersonalizedJobs(params?: { page?: number; limit?: number }, token?: string) {
    return request<ApiResponse<{ jobs: Job[]; hasPreferences: boolean; total: number }>>(
      '/users/me/personalized-jobs',
      {
        params,
        token,
      }
    );
  },

  // ==========================================
  // === USER PROFILE ===
  // ==========================================
  async getProfile(token: string) {
    return request<ApiResponse<User>>('/users/me', { token });
  },

  async updateProfile(data: { name?: string; image?: string }, token: string) {
    return request<ApiResponse<User>>('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(data),
      token,
    });
  },

  // ==========================================
  // === AUTHENTICATION & PASSWORD RESET ===
  // ==========================================
  async login(email: string, password: string) {
    return request<ApiResponse<{ user: User; accessToken: string; refreshToken?: string }>>(
      '/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    );
  },

  async sendRegistrationOtp(email: string) {
    return request<ApiResponse<{ message: string }>>('/auth/send-registration-otp', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  async verifyRegistrationOtp(email: string, otp: string) {
    return request<ApiResponse<{ verified: boolean; registrationToken: string }>>(
      '/auth/verify-registration-otp',
      {
        method: 'POST',
        body: JSON.stringify({ email, otp }),
      }
    );
  },

  async register(
    data:
      | { name: string; email: string; password: string; registrationToken?: string }
      | string,
    emailArg?: string,
    passwordArg?: string
  ) {
    const payload =
      typeof data === 'string'
        ? { name: data, email: emailArg, password: passwordArg }
        : data;

    return request<ApiResponse<{ user: User; accessToken: string; refreshToken?: string }>>(
      '/auth/register',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  },

  async forgotPassword(email: string) {
    return request<ApiResponse<{ message: string }>>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  async verifyOtp(email: string, otp: string) {
    return request<
      ApiResponse<{
        message?: string;
        resetToken?: string;
        registrationToken?: string;
        verified: boolean;
      }>
    >('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    });
  },

  async resetPassword(
    tokenOrEmail: string | { resetToken: string; newPassword: string; email?: string },
    tokenOrPasswordArg?: string,
    newPasswordArg?: string
  ) {
    let payload: { resetToken: string; newPassword: string; email?: string };

    if (typeof tokenOrEmail === 'object' && tokenOrEmail !== null) {
      payload = {
        resetToken: tokenOrEmail.resetToken,
        newPassword: tokenOrEmail.newPassword,
        email: tokenOrEmail.email,
      };
    } else if (newPasswordArg !== undefined) {
      payload = {
        email: tokenOrEmail,
        resetToken: tokenOrPasswordArg!,
        newPassword: newPasswordArg,
      };
    } else {
      payload = {
        resetToken: tokenOrEmail,
        newPassword: tokenOrPasswordArg!,
      };
    }

    return request<ApiResponse<{ message: string }>>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getMe(token: string) {
    return request<ApiResponse<{ user: User }>>('/auth/me', { token });
  },

  async logout(token?: string) {
    return request<ApiResponse<{ loggedOut: boolean }>>('/auth/logout', {
      method: 'POST',
      token,
    });
  },

  // ==========================================
  // === ADMIN: ANALYTICS & JOBS ===
  // ==========================================
  async getAdminOverview(token: string) {
    return request<ApiResponse<AdminAnalyticsOverview>>('/admin/analytics/overview', {
      token,
    });
  },

  async getAdminJobs(filters?: JobFilters, token?: string) {
    return request<ApiResponse<Job[]>>('/admin/jobs', {
      params: filters as Record<string, any>,
      token,
    });
  },

  async getAdminJobById(id: string, token: string) {
    return request<ApiResponse<Job>>(`/admin/jobs/${id}`, {
      token,
    });
  },

  async createJob(data: any, token: string) {
    return request<ApiResponse<Job>>('/admin/jobs', {
      method: 'POST',
      body: JSON.stringify(data),
      token,
    });
  },

  async updateJob(id: string, data: any, token: string) {
    return request<ApiResponse<Job>>(`/admin/jobs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
      token,
    });
  },

  async deleteJob(id: string, token: string) {
    return request<ApiResponse<{ id: string; deleted: boolean }>>(`/admin/jobs/${id}`, {
      method: 'DELETE',
      token,
    });
  },

  async publishJob(id: string, token: string) {
    return request<ApiResponse<Job>>(`/admin/jobs/${id}/publish`, {
      method: 'POST',
      token,
    });
  },

  async unpublishJob(id: string, token: string) {
    return request<ApiResponse<Job>>(`/admin/jobs/${id}/unpublish`, {
      method: 'POST',
      token,
    });
  },

  async closeJob(id: string, token: string) {
    return request<ApiResponse<Job>>(`/admin/jobs/${id}/close`, {
      method: 'POST',
      token,
    });
  },

  async addJobAttachment(jobId: string, data: { name: string; url: string; size?: number }, token: string) {
    return request<ApiResponse<any>>(`/admin/jobs/${jobId}/attachments`, {
      method: 'POST',
      body: JSON.stringify(data),
      token,
    });
  },

  async deleteJobAttachment(jobId: string, attachmentId: string, token: string) {
    return request<ApiResponse<{ message: string }>>(`/admin/jobs/${jobId}/attachments/${attachmentId}`, {
      method: 'DELETE',
      token,
    });
  },

  // ==========================================
  // === ADMIN: TAXONOMY & MASTER DATA (CRUD) ===
  // ==========================================
  async createCategory(data: { name: string; slug?: string; description?: string }, token: string) {
    return request<ApiResponse<Category>>('/admin/categories', {
      method: 'POST',
      body: JSON.stringify(data),
      token,
    });
  },

  async updateCategory(
    id: string,
    data: { name?: string; slug?: string; description?: string },
    token: string
  ) {
    return request<ApiResponse<Category>>(`/admin/categories/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
      token,
    });
  },

  async deleteCategory(id: string, token: string) {
    return request<ApiResponse<{ message: string; deleted?: boolean }>>(`/admin/categories/${id}`, {
      method: 'DELETE',
      token,
    });
  },

  async createOrganization(
    data: { name: string; slug?: string; description?: string; logo?: string; website?: string },
    token: string
  ) {
    return request<ApiResponse<Organization>>('/admin/organizations', {
      method: 'POST',
      body: JSON.stringify(data),
      token,
    });
  },

  async updateOrganization(
    id: string,
    data: { name?: string; slug?: string; description?: string; logo?: string; website?: string },
    token: string
  ) {
    return request<ApiResponse<Organization>>(`/admin/organizations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
      token,
    });
  },

  async deleteOrganization(id: string, token: string) {
    return request<ApiResponse<{ message: string; deleted?: boolean }>>(`/admin/organizations/${id}`, {
      method: 'DELETE',
      token,
    });
  },

  async createEducationLevel(data: { name: string }, token: string) {
    return request<ApiResponse<EducationLevel>>('/admin/education-levels', {
      method: 'POST',
      body: JSON.stringify(data),
      token,
    });
  },

  async updateEducationLevel(id: string, data: { name: string }, token: string) {
    return request<ApiResponse<EducationLevel>>(`/admin/education-levels/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
      token,
    });
  },

  async deleteEducationLevel(id: string, token: string) {
    return request<ApiResponse<{ message: string; deleted?: boolean }>>(`/admin/education-levels/${id}`, {
      method: 'DELETE',
      token,
    });
  },

  async createLocation(data: { name: string }, token: string) {
    return request<ApiResponse<Location>>('/admin/locations', {
      method: 'POST',
      body: JSON.stringify(data),
      token,
    });
  },

  async updateLocation(id: string, data: { name: string }, token: string) {
    return request<ApiResponse<Location>>(`/admin/locations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
      token,
    });
  },

  async deleteLocation(id: string, token: string) {
    return request<ApiResponse<{ message: string; deleted?: boolean }>>(`/admin/locations/${id}`, {
      method: 'DELETE',
      token,
    });
  },

  // ==========================================
  // === NOTIFICATIONS & IN-APP ALERTS ===
  // ==========================================
  async getNotifications(token: string) {
    return request<ApiResponse<{ notifications: any[]; unreadCount: number }>>(
      '/notifications',
      { token }
    );
  },

  async markNotificationAsRead(id: string, token: string) {
    return request<ApiResponse<{ success: boolean }>>(
      `/notifications/${id}/read`,
      {
        method: 'PATCH',
        token,
      }
    );
  },

  async markAllNotificationsAsRead(token: string) {
    return request<ApiResponse<{ success: boolean }>>(
      '/notifications/read-all',
      {
        method: 'PATCH',
        token,
      }
    );
  },

  // ==========================================
  // === WEB PUSH NOTIFICATIONS ===
  // ==========================================
  async getVapidPublicKey(token: string) {
    return request<ApiResponse<{ publicKey: string }>>(
      '/notifications/vapid-public-key',
      { token }
    );
  },

  async subscribePushNotification(subscription: PushSubscriptionJSON, token: string) {
    return request<ApiResponse<{ success: boolean }>>(
      '/notifications/push/subscribe',
      {
        method: 'POST',
        body: JSON.stringify(subscription),
        token,
      }
    );
  },

  async unsubscribePushNotification(token: string) {
    return request<ApiResponse<{ success: boolean }>>(
      '/notifications/push/unsubscribe',
      {
        method: 'POST',
        token,
      }
    );
  },
  
  // ==========================================
  // === ADMIN: USER MANAGEMENT ===
  // ==========================================
  async getAllUsers(params?: { page?: number; limit?: number; search?: string }, token?: string) {
    return request<ApiResponse<User[]>>('/admin/users', {
      params,
      token,
    });
  },

  async getUserById(id: string, token: string) {
    return request<ApiResponse<User>>(`/admin/users/${id}`, {
      token,
    });
  },

  async updateUserRole(id: string, role: string, token: string) {
    return request<ApiResponse<User>>(`/admin/users/${id}/role`, {
      method: 'PATCH',
      body: JSON.stringify({ role }),
      token,
    });
  },

  async updateUserStatus(id: string, status: string, token: string) {
    return request<ApiResponse<User>>(`/admin/users/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
      token,
    });
  },

  // ==========================================
  // === ATOMIC BOOKMARK TOGGLE ===
  // ==========================================
  async toggleBookmark(jobId: string, token: string) {
    return request<ApiResponse<{ jobId: string; isBookmarked: boolean; action: 'SAVED' | 'REMOVED' }>>(
      `/jobs/${jobId}/bookmark/toggle`,
      {
        method: 'POST',
        token,
      }
    );
  },

  async getSavedJobs(
    params: { search?: string; status?: string; page?: number; limit?: number },
    token: string
  ) {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.status) query.set('status', params.status);
    if (params?.page) query.set('page', params.page.toString());
    if (params?.limit) query.set('limit', params.limit.toString());

    return request<ApiResponse<{ jobs: any[]; total: number }>>(
      `/users/me/saved-jobs?${query.toString()}`,
      { token }
    );
  },
  
};

