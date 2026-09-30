export type UserRole = 'USER' | 'EDITOR' | 'ADMIN' | 'PUBLISHER';

export type JobStatus = 'DRAFT' | 'PUBLISHED' | 'CLOSED' | 'CANCELLED';

export type AttachmentType = 'CIRCULAR' | 'IMAGE' | 'NOTICE' | 'OTHER';

export type ApplicationStatus =
  | 'SAVED'
  | 'APPLIED'
  | 'EXAM_SCHEDULED'
  | 'EXAM_COMPLETED'
  | 'RESULT_PUBLISHED'
  | 'SELECTED'
  | 'REJECTED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  image?: string | null;
  isActive?: boolean;
  createdAt: string;
  updatedAt?: string;
  _count?: {
    savedJobs?: number;
    applications?: number;
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
  _count?: {
    jobs?: number;
  };
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  logo?: string | null;
  website?: string | null;
  type?: string;
  verified?: boolean;
  location?: string;
  createdAt?: string;
  updatedAt?: string;
  _count?: {
    jobs?: number;
  };
}

export interface EducationLevel {
  id: string;
  name: string;
  slug: string;
  createdAt?: string;
  updatedAt?: string;
  _count?: {
    jobs?: number;
  };
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  createdAt?: string;
  updatedAt?: string;
  _count?: {
    jobs?: number;
  };
}

export interface JobAttachment {
  id: string;
  jobId: string;
  type: AttachmentType;
  url: string;
  title: string;
  createdAt: string;
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  organizationId?: string;
  organization: Organization;
  description: string;
  responsibilities?: string | null;
  requirements?: string | null;
  eligibility?: string | null;
  applicationProcess?: string | null;
  vacancy?: number | null;
  salary?: string | null;
  experience?: string | null;
  ageLimit?: string | null;
  gender?: string | null;
  applicationFee?: string | null;
  publishedAt?: string | null;
  applicationStart?: string | null;
  deadline: string;
  officialUrl?: string | null;
  applicationUrl?: string | null;
  status: JobStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  availabilityStatus?: 'OPEN' | 'CLOSING_SOON' | 'CLOSED' | 'DRAFT' | 'CANCELLED';
  isClosingSoon?: boolean;
  isSaved?: boolean;
  categories: Category[];
  educationLevels: EducationLevel[];
  locations: Location[];
  attachments?: JobAttachment[];
  stats?: {
    savedCount: number;
    viewsCount: number;
  };
}

export interface ApplicationTracker {
  id: string;
  userId: string;
  jobId: string;
  job: Job;
  status: ApplicationStatus;
  notes?: string | null;
  examDate?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SavedJob {
  userId: string;
  jobId: string;
  job: Job;
  createdAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  pagination?: PaginationMeta;
  errors?: Record<string, string> | unknown[];
}

export interface AdminAnalyticsOverview {
  totalJobs: number;
  publishedJobs: number;
  draftJobs: number;
  closedJobs: number;
  totalVacancies: number;
  totalUsers: number;
  totalApplications: number;
  totalSavedJobs: number;
  totalOrganizations: number;
  totalCategories: number;
  recentJobs: Job[];
  popularJobs: Job[];
}

export interface JobFilters {
  search?: string;
  category?: string;
  categories?: string[];
  education?: string;
  location?: string;
  experience?: string;
  organization?: string;
  status?: JobStatus;
  featured?: boolean;
  page?: number | string;
  limit?: number | string;
  sort?: 'newest' | 'oldest' | 'deadline' | 'salary';
}
