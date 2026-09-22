import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return 'N/A';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(date: Date | string | null | undefined): string {
  if (!date) return 'N/A';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getDaysRemaining(deadline: Date | string): {
  days: number;
  hours: number;
  isExpired: boolean;
  label: string;
} {
  const target = new Date(deadline).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, isExpired: true, label: 'Deadline Passed' };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days === 0) {
    return { days: 0, hours, isExpired: false, label: `${hours}h left today!` };
  } else if (days === 1) {
    return { days: 1, hours, isExpired: false, label: '1 day left!' };
  }

  return { days, hours, isExpired: false, label: `${days} days left` };
}

export function getOrgTypeBadge(type: string): { label: string; className: string } {
  switch (type?.toUpperCase()) {
    case 'GOVERNMENT':
      return { label: 'Government', className: 'badge-govt' };
    case 'BANK':
      return { label: 'Banking Sector', className: 'badge-bank' };
    case 'PRIVATE':
      return { label: 'Private / Tech', className: 'badge-tech' };
    case 'NGO':
      return { label: 'NGO & Dev', className: 'badge-warning' };
    case 'SEMI_GOVERNMENT':
      return { label: 'Semi-Govt', className: 'badge-govt' };
    case 'AUTONOMOUS':
      return { label: 'Autonomous Body', className: 'badge-bank' };
    default:
      return { label: type || 'General', className: 'badge-neutral' };
  }
}

export function getStatusBadge(status: string): { label: string; className: string } {
  switch (status?.toUpperCase()) {
    case 'APPLIED':
      return { label: 'Applied', className: 'badge-tech' };
    case 'EXAM_PENDING':
      return { label: 'Exam Scheduled', className: 'badge-warning' };
    case 'VIVA_SCHEDULED':
      return { label: 'Viva / Interview', className: 'badge-bank' };
    case 'PASSED':
      return { label: 'Selected / Passed', className: 'badge-govt' };
    case 'REJECTED':
      return { label: 'Not Selected', className: 'badge-urgent' };
    case 'WITHDRAWN':
      return { label: 'Withdrawn', className: 'badge-neutral' };
    case 'PUBLISHED':
      return { label: 'Active Circular', className: 'badge-govt' };
    case 'DRAFT':
      return { label: 'Draft Notice', className: 'badge-neutral' };
    case 'EXPIRED':
      return { label: 'Expired', className: 'badge-urgent' };
    default:
      return { label: status || 'Pending', className: 'badge-neutral' };
  }
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}
