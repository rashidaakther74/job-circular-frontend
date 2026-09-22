import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';
import { INITIAL_CATEGORIES, INITIAL_ORGANIZATIONS, INITIAL_CIRCULARS } from '@/lib/data-store';

export async function GET() {
  try {
    // 1. Seed Categories
    for (const cat of INITIAL_CATEGORIES) {
      await prisma.category.upsert({
        where: { slug: cat.slug },
        update: { name: cat.name, icon: cat.icon, description: cat.description },
        create: { id: cat.id, name: cat.name, slug: cat.slug, icon: cat.icon, description: cat.description },
      });
    }

    // 2. Seed Organizations
    for (const org of INITIAL_ORGANIZATIONS) {
      await prisma.organization.upsert({
        where: { slug: org.slug },
        update: {
          name: org.name,
          type: org.type,
          verified: org.verified,
          location: org.location,
          website: org.website,
          description: org.description,
        },
        create: {
          id: org.id,
          name: org.name,
          slug: org.slug,
          type: org.type,
          verified: org.verified,
          location: org.location,
          website: org.website,
          description: org.description,
        },
      });
    }

    // 3. Seed Demo Users
    const defaultPasswordHash = await hashPassword('admin123');
    const userPasswordHash = await hashPassword('seeker123');

    const adminUser = await prisma.user.upsert({
      where: { email: 'admin@careerpulse.com' },
      update: {},
      create: {
        id: 'admin-demo-1',
        name: 'System Administrator',
        email: 'admin@careerpulse.com',
        passwordHash: defaultPasswordHash,
        role: 'ADMIN',
      },
    });

    const seekerUser = await prisma.user.upsert({
      where: { email: 'seeker@careerpulse.com' },
      update: {},
      create: {
        id: 'user-demo',
        name: 'Rahim Ahmed',
        email: 'seeker@careerpulse.com',
        passwordHash: userPasswordHash,
        role: 'USER',
        phone: '+8801712345678',
      },
    });

    // 4. Seed Circulars
    for (const circ of INITIAL_CIRCULARS) {
      await prisma.jobCircular.upsert({
        where: { slug: circ.slug },
        update: {
          title: circ.title,
          vacancies: circ.vacancies,
          jobType: circ.jobType,
          experienceLevel: circ.experienceLevel,
          educationRequirements: circ.educationRequirements,
          ageLimit: circ.ageLimit,
          applicationFee: circ.applicationFee,
          salaryRange: circ.salaryRange,
          location: circ.location,
          applicationDeadline: new Date(circ.applicationDeadline),
          status: circ.status,
          officialCircularUrl: circ.officialCircularUrl,
          applicationLink: circ.applicationLink,
          isFeatured: circ.isFeatured,
          isGovernment: circ.isGovernment,
          viewsCount: circ.viewsCount,
          downloadsCount: circ.downloadsCount,
          description: circ.description,
          requirements: circ.requirements,
          howToApply: circ.howToApply,
        },
        create: {
          id: circ.id,
          title: circ.title,
          slug: circ.slug,
          organizationId: circ.organization.id,
          categoryId: circ.category.id,
          vacancies: circ.vacancies,
          jobType: circ.jobType,
          experienceLevel: circ.experienceLevel,
          educationRequirements: circ.educationRequirements,
          ageLimit: circ.ageLimit,
          applicationFee: circ.applicationFee,
          salaryRange: circ.salaryRange,
          location: circ.location,
          applicationDeadline: new Date(circ.applicationDeadline),
          status: circ.status,
          officialCircularUrl: circ.officialCircularUrl,
          applicationLink: circ.applicationLink,
          isFeatured: circ.isFeatured,
          isGovernment: circ.isGovernment,
          viewsCount: circ.viewsCount,
          downloadsCount: circ.downloadsCount,
          description: circ.description,
          requirements: circ.requirements,
          howToApply: circ.howToApply,
          postedById: adminUser.id,
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully with realistic circulars, users, and organizations!',
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message,
    }, { status: 500 });
  }
}
