const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding CareerPulse PostgreSQL Database...');

  // 1. Categories
  const categories = [
    {
      id: 'cat-govt',
      name: 'Government & Ministry',
      slug: 'government-ministry',
      icon: 'Landmark',
      description: 'BCS, Ministries, Directorates, PSC, Non-Cadre and Autonomous Govt bodies circulars.',
    },
    {
      id: 'cat-bank',
      name: 'Bank & Financial Institutions',
      slug: 'bank-financial',
      icon: 'Building2',
      description: 'Central bank, state-owned commercial banks, private banks, and NBFI career notices.',
    },
    {
      id: 'cat-tech',
      name: 'IT & Software Engineering',
      slug: 'it-software',
      icon: 'Code2',
      description: 'Software development, DevOps, AI, cybersecurity, systems administration & QA positions.',
    },
    {
      id: 'cat-ngo',
      name: 'NGO & Development',
      slug: 'ngo-development',
      icon: 'Globe',
      description: 'UN agencies, international NGOs, humanitarian foundations, and development project posts.',
    },
    {
      id: 'cat-edu',
      name: 'Education & Faculty',
      slug: 'education-faculty',
      icon: 'GraduationCap',
      description: 'Public & private university lecturers, college professors, school teachers, and researchers.',
    },
    {
      id: 'cat-eng',
      name: 'Engineering & Construction',
      slug: 'engineering-construction',
      icon: 'HardHat',
      description: 'Civil, electrical, mechanical, textile, architectural, and project engineering roles.',
    },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, icon: cat.icon, description: cat.description },
      create: cat,
    });
  }
  console.log('✔ Categories seeded');

  // 2. Organizations
  const organizations = [
    {
      id: 'org-bpsc',
      name: 'Bangladesh Public Service Commission (BPSC)',
      slug: 'bpsc',
      type: 'GOVERNMENT',
      verified: true,
      location: 'Agargaon, Dhaka',
      website: 'http://www.bpsc.gov.bd',
      description: 'Constitutional body responsible for recruitment of civil servants and BCS Cadres.',
    },
    {
      id: 'org-bb',
      name: 'Bangladesh Bank (Central Bank)',
      slug: 'bangladesh-bank',
      type: 'BANK',
      verified: true,
      location: 'Motijheel C/A, Dhaka',
      website: 'https://erecruitment.bb.org.bd',
      description: 'Central bank of Bangladesh managing monetary policy and banking supervision.',
    },
    {
      id: 'org-rhd',
      name: 'Roads and Highways Department (RHD)',
      slug: 'roads-and-highways',
      type: 'GOVERNMENT',
      verified: true,
      location: 'Tejgaon, Dhaka',
      website: 'http://rhd.teletalk.com.bd',
      description: 'Department of the Ministry of Road Transport and Bridges.',
    },
    {
      id: 'org-brac',
      name: 'BRAC International',
      slug: 'brac',
      type: 'NGO',
      verified: true,
      location: 'Mohakhali, Dhaka',
      website: 'https://www.brac.net/careers',
      description: 'Global international development organisation based in Bangladesh.',
    },
    {
      id: 'org-grameen',
      name: 'Grameenphone Ltd.',
      slug: 'grameenphone',
      type: 'PRIVATE',
      verified: true,
      location: 'Bashundhara R/A, Dhaka',
      website: 'https://www.grameenphone.com/about/careers',
      description: 'Leading telecommunications service provider in Bangladesh.',
    },
    {
      id: 'org-sonali',
      name: 'Sonali Bank PLC',
      slug: 'sonali-bank',
      type: 'BANK',
      verified: true,
      location: 'Motijheel, Dhaka',
      website: 'https://erecruitment.bb.org.bd',
      description: 'Largest state-owned commercial bank in Bangladesh.',
    },
  ];

  for (const org of organizations) {
    await prisma.organization.upsert({
      where: { slug: org.slug },
      update: org,
      create: org,
    });
  }
  console.log('✔ Organizations seeded');

  // 3. Demo Users
  const adminHash = await bcrypt.hash('admin123', 10);
  const userHash = await bcrypt.hash('seeker123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@careerpulse.com' },
    update: {},
    create: {
      id: 'admin-demo-1',
      name: 'System Administrator',
      email: 'admin@careerpulse.com',
      passwordHash: adminHash,
      role: 'ADMIN',
    },
  });

  const seeker = await prisma.user.upsert({
    where: { email: 'seeker@careerpulse.com' },
    update: {},
    create: {
      id: 'user-demo',
      name: 'Rahim Ahmed',
      email: 'seeker@careerpulse.com',
      passwordHash: userHash,
      role: 'USER',
      phone: '+8801712345678',
    },
  });
  console.log('✔ Users seeded');

  // 4. Circulars
  const circulars = [
    {
      id: 'circ-47-bcs',
      title: '47th Bangladesh Civil Service (BCS) General & Technical Cadre Circular',
      slug: '47th-bcs-circular-2026',
      organizationId: 'org-bpsc',
      categoryId: 'cat-govt',
      vacancies: 3460,
      jobType: 'FULL_TIME',
      experienceLevel: 'Entry Level / Fresher',
      educationRequirements: '4-Year Bachelor Degree or Masters from any recognized university with minimum CGPA 2.50.',
      ageLimit: '21 to 32 Years as of application date (Relaxed for Freedom Fighter quotas).',
      applicationFee: 'BDT 700 (General) / BDT 100 (Ethnic Minority & PwD) via Teletalk Pre-paid SMS',
      salaryRange: 'National Pay Scale 2015: Grade 9 (BDT 22,000 - 53,060) + Allowances',
      location: 'Nationwide (All Districts of Bangladesh)',
      applicationDeadline: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000),
      publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      status: 'PUBLISHED',
      officialCircularUrl: 'http://www.bpsc.gov.bd/site/notices/47bcs-official-notice.pdf',
      applicationLink: 'http://bpsc.teletalk.com.bd',
      isFeatured: true,
      isGovernment: true,
      viewsCount: 45890,
      downloadsCount: 14200,
      description: 'The Bangladesh Public Service Commission (BPSC) has officially published the 47th BCS Examination circular for recruitment to 3,460 vacant cadre positions across administration, police, foreign affairs, audit, customs, tax, health, agriculture, and general education services.',
      requirements: '- Must be a citizen of Bangladesh by birth.\n- Minimum 4-year Bachelor degree.\n- Physical fitness standards conforming to BPSC cadre rules.',
      howToApply: '1. Visit http://bpsc.teletalk.com.bd\n2. Fill in BPSC Form-1 online.\n3. Pay fee via Teletalk pre-paid mobile SMS.',
      postedById: admin.id,
    },
    {
      id: 'circ-bb-ad',
      title: 'Assistant Director (General & IT) Recruitment in Bangladesh Bank',
      slug: 'bangladesh-bank-assistant-director-ad-2026',
      organizationId: 'org-bb',
      categoryId: 'cat-bank',
      vacancies: 185,
      jobType: 'FULL_TIME',
      experienceLevel: 'Entry Level / Fresher',
      educationRequirements: '4-Year Honours / Master’s in Economics, Finance, Business, CSE, EEE, Statistics, or Math.',
      ageLimit: 'Maximum 30 Years (32 Years for quota beneficiaries).',
      applicationFee: 'BDT 200 via Rocket / bKash / Nagad online payment gateway',
      salaryRange: 'Grade 9 (BDT 22,000 - 53,060) + Bank Specific Bonus & Medical Allowances',
      location: 'Bangladesh Bank Head Office & Regional Branches',
      applicationDeadline: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000),
      publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      status: 'PUBLISHED',
      officialCircularUrl: 'https://erecruitment.bb.org.bd/notices/ad_general_2026.pdf',
      applicationLink: 'https://erecruitment.bb.org.bd',
      isFeatured: true,
      isGovernment: false,
      viewsCount: 32150,
      downloadsCount: 9800,
      description: 'Bankers Selection Committee Secretariat (BSCS), Bangladesh Bank invites online applications from eligible candidates for the post of Assistant Director (General).',
      requirements: '- 4-Year Bachelor Degree with at least two first divisions in public exams.\n- Strong quantitative aptitude and analytical thinking.',
      howToApply: '1. Visit https://erecruitment.bb.org.bd\n2. Log in using your Tracking ID.\n3. Submit e-Application and pay fee.',
      postedById: admin.id,
    },
    {
      id: 'circ-rhd-ae',
      title: 'Assistant Engineer (Civil & Mechanical) - Roads and Highways Dept',
      slug: 'rhd-assistant-engineer-civil-mechanical-circular',
      organizationId: 'org-rhd',
      categoryId: 'cat-eng',
      vacancies: 94,
      jobType: 'FULL_TIME',
      experienceLevel: 'Fresher to 2 Years',
      educationRequirements: 'B.Sc. in Civil Engineering or Mechanical Engineering from recognized university.',
      ageLimit: '18 to 30 Years',
      applicationFee: 'BDT 560 via Teletalk SMS',
      salaryRange: 'National Pay Scale Grade 9 (BDT 22,000 - 53,060)',
      location: 'Various Field Divisions, Roads & Highways Department',
      applicationDeadline: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
      publishedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      status: 'PUBLISHED',
      officialCircularUrl: 'http://rhd.teletalk.com.bd/circular_rhd_2026.pdf',
      applicationLink: 'http://rhd.teletalk.com.bd',
      isFeatured: false,
      isGovernment: true,
      viewsCount: 18400,
      downloadsCount: 4200,
      description: 'Ministry of Road Transport and Bridges, Roads and Highways Department (RHD) invites online applications for Assistant Engineer (Civil - 72, Mechanical - 22) permanent non-cadre engineering positions.',
      howToApply: 'Apply online at http://rhd.teletalk.com.bd',
      postedById: admin.id,
    },
    {
      id: 'circ-sonali-off',
      title: 'Senior Officer & Officer (General & Cash) - Combined 8 Banks',
      slug: 'combined-8-banks-officer-cash-circular-2026',
      organizationId: 'org-sonali',
      categoryId: 'cat-bank',
      vacancies: 2450,
      jobType: 'FULL_TIME',
      experienceLevel: 'Fresher / Entry Level',
      educationRequirements: 'Post Graduate / 4-Year Bachelor Degree in any discipline with no 3rd division.',
      ageLimit: '30 Years (32 for quota holders)',
      applicationFee: 'BDT 200 via Dutch-Bangla Bank Rocket Gateway',
      salaryRange: 'National Pay Scale Grade 10 (BDT 16,000 - 38,640)',
      location: 'All Districts of Bangladesh',
      applicationDeadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
      publishedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
      status: 'PUBLISHED',
      officialCircularUrl: 'https://erecruitment.bb.org.bd/combined_8_banks_circular.pdf',
      applicationLink: 'https://erecruitment.bb.org.bd',
      isFeatured: true,
      isGovernment: false,
      viewsCount: 51200,
      downloadsCount: 18900,
      description: 'Under Bankers Selection Committee Secretariat, 2,450 vacancies across Sonali Bank, Janata Bank, Agrani Bank, Rupali Bank, Bangladesh Development Bank, Krishi Bank, Rajshahi Krishi Unnayan Bank, and Ansar VDP Bank are announced.',
      howToApply: 'Apply through https://erecruitment.bb.org.bd',
      postedById: admin.id,
    },
  ];

  for (const circ of circulars) {
    await prisma.jobCircular.upsert({
      where: { slug: circ.slug },
      update: circ,
      create: circ,
    });
  }
  console.log('✔ Job Circulars seeded');

  // 5. Personal Application Diary entry for demo user
  await prisma.personalApplication.upsert({
    where: {
      userId_circularId: {
        userId: seeker.id,
        circularId: 'circ-47-bcs',
      },
    },
    update: {},
    create: {
      userId: seeker.id,
      circularId: 'circ-47-bcs',
      rollNumber: 'BCS-2026-884920',
      trackingNotes: 'Fee BDT 700 paid via Teletalk SMS. Applied for Admin and Foreign Affairs cadres.',
      status: 'APPLIED',
      examDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
      admitCardUrl: 'http://bpsc.teletalk.com.bd/admit-card-download',
    },
  });

  // 6. Bookmark for demo user
  await prisma.bookmark.upsert({
    where: {
      userId_circularId: {
        userId: seeker.id,
        circularId: 'circ-bb-ad',
      },
    },
    update: {},
    create: {
      userId: seeker.id,
      circularId: 'circ-bb-ad',
    },
  });
  console.log('✔ Bookmarks and Personal Applications seeded');

  console.log('Database seeding finished successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
