'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { addOrUpdateCircular, deleteCircularFromStore, CircularData } from '@/lib/data-store';
import { slugify } from '@/lib/utils';

export async function createCircularAction(formData: FormData) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'ADMIN' && user.role !== 'PUBLISHER')) {
      return { success: false, error: 'Unauthorized. Admin or Publisher role required.' };
    }

    const title = formData.get('title') as string;
    const organizationName = formData.get('organizationName') as string;
    const organizationType = (formData.get('organizationType') as string) || 'GOVERNMENT';
    const categoryName = (formData.get('categoryName') as string) || 'Government & Ministry';
    const vacancies = parseInt(formData.get('vacancies') as string, 10) || 1;
    const jobType = (formData.get('jobType') as string) || 'FULL_TIME';
    const experienceLevel = formData.get('experienceLevel') as string;
    const educationRequirements = formData.get('educationRequirements') as string;
    const ageLimit = formData.get('ageLimit') as string;
    const applicationFee = formData.get('applicationFee') as string;
    const salaryRange = formData.get('salaryRange') as string;
    const location = (formData.get('location') as string) || 'Dhaka, Bangladesh';
    const applicationDeadlineStr = formData.get('applicationDeadline') as string;
    const applicationLink = formData.get('applicationLink') as string;
    const officialCircularUrl = formData.get('officialCircularUrl') as string;
    const description = formData.get('description') as string;
    const requirements = formData.get('requirements') as string;
    const howToApply = formData.get('howToApply') as string;
    const isFeatured = formData.get('isFeatured') === 'true';
    const isGovernment = organizationType === 'GOVERNMENT' || formData.get('isGovernment') === 'true';

    if (!title || !applicationLink || !description || !applicationDeadlineStr) {
      return { success: false, error: 'Please fill in all required fields (Title, Application Link, Deadline, Description).' };
    }

    const slug = `${slugify(title)}-${Date.now().toString().slice(-4)}`;
    const deadlineDate = new Date(applicationDeadlineStr);

    const newCircular: CircularData = {
      id: `circ-${Date.now()}`,
      title,
      slug,
      organization: {
        id: `org-${slugify(organizationName)}`,
        name: organizationName,
        slug: slugify(organizationName),
        type: organizationType,
        verified: true,
      },
      category: {
        id: `cat-${slugify(categoryName)}`,
        name: categoryName,
        slug: slugify(categoryName),
      },
      vacancies,
      jobType,
      experienceLevel,
      educationRequirements,
      ageLimit,
      applicationFee,
      salaryRange,
      location,
      applicationDeadline: deadlineDate.toISOString(),
      publishedAt: new Date().toISOString(),
      status: 'PUBLISHED',
      officialCircularUrl: officialCircularUrl || undefined,
      applicationLink,
      isFeatured,
      isGovernment,
      viewsCount: 1,
      downloadsCount: 0,
      description,
      requirements,
      howToApply,
    };

    // Store in runtime store
    addOrUpdateCircular(newCircular);

    // Try persisting to Prisma if active
    try {
      let org = await prisma.organization.findFirst({
        where: { name: organizationName },
      });
      if (!org) {
        org = await prisma.organization.create({
          data: {
            name: organizationName,
            slug: slugify(organizationName),
            type: organizationType,
            verified: true,
          },
        });
      }

      let cat = await prisma.category.findFirst({
        where: { name: categoryName },
      });
      if (!cat) {
        cat = await prisma.category.create({
          data: {
            name: categoryName,
            slug: slugify(categoryName),
          },
        });
      }

      await prisma.jobCircular.create({
        data: {
          title,
          slug,
          organizationId: org.id,
          categoryId: cat.id,
          vacancies,
          jobType,
          experienceLevel,
          educationRequirements,
          ageLimit,
          applicationFee,
          salaryRange,
          location,
          applicationDeadline: deadlineDate,
          status: 'PUBLISHED',
          officialCircularUrl,
          applicationLink,
          isFeatured,
          isGovernment,
          description,
          requirements,
          howToApply,
        },
      });
    } catch {
      // Prisma optional in runtime fallback
    }

    revalidatePath('/');
    revalidatePath('/circulars');
    revalidatePath('/admin/circulars');

    return { success: true, slug };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to create circular.' };
  }
}

export async function deleteCircularAction(id: string) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return { success: false, error: 'Unauthorized.' };
    }

    deleteCircularFromStore(id);

    try {
      await prisma.jobCircular.delete({
        where: { id },
      });
    } catch {
      // ignore
    }

    revalidatePath('/');
    revalidatePath('/circulars');
    revalidatePath('/admin/circulars');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to delete circular.' };
  }
}
