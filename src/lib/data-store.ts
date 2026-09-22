import prisma from './prisma';

export interface CircularData {
  id: string;
  title: string;
  slug: string;
  organization: {
    id: string;
    name: string;
    slug: string;
    logo?: string;
    type: string;
    verified: boolean;
    location?: string;
    website?: string;
    description?: string;
  };
  category: {
    id: string;
    name: string;
    slug: string;
    icon?: string;
  };
  vacancies: number;
  jobType: string;
  experienceLevel?: string;
  educationRequirements?: string;
  ageLimit?: string;
  applicationFee?: string;
  salaryRange?: string;
  location: string;
  applicationDeadline: string; // ISO string
  publishedAt: string;
  status: 'PUBLISHED' | 'DRAFT' | 'EXPIRED' | 'ARCHIVED';
  officialCircularUrl?: string;
  applicationLink: string;
  isFeatured: boolean;
  isGovernment: boolean;
  viewsCount: number;
  downloadsCount: number;
  description: string;
  requirements?: string;
  howToApply?: string;
  circularNoticeImage?: string;
}

export const INITIAL_CATEGORIES = [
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
  {
    id: 'cat-health',
    name: 'Healthcare & Pharma',
    slug: 'healthcare-pharma',
    icon: 'HeartPulse',
    description: 'Medical officers, specialized doctors, pharmacists, nurses, and lab technologists.',
  },
  {
    id: 'cat-defence',
    name: 'Defence & Law Enforcement',
    slug: 'defence-law-enforcement',
    icon: 'ShieldCheck',
    description: 'Military cadet, police sub-inspector, border guards, and security agency recruitments.',
  },
];

export const INITIAL_ORGANIZATIONS = [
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

export const INITIAL_CIRCULARS: CircularData[] = [
  {
    id: 'circ-47-bcs',
    title: '47th Bangladesh Civil Service (BCS) General & Technical Cadre Circular',
    slug: '47th-bcs-circular-2026',
    organization: INITIAL_ORGANIZATIONS[0],
    category: INITIAL_CATEGORIES[0],
    vacancies: 3460,
    jobType: 'FULL_TIME',
    experienceLevel: 'Entry Level / Fresher',
    educationRequirements: '4-Year Bachelor Degree or Masters from any recognized university with minimum CGPA 2.50.',
    ageLimit: '21 to 32 Years as of application date (Relaxed for Freedom Fighter quotas).',
    applicationFee: 'BDT 700 (General) / BDT 100 (Ethnic Minority & PwD) via Teletalk Pre-paid SMS',
    salaryRange: 'National Pay Scale 2015: Grade 9 (BDT 22,000 - 53,060) + Allowances',
    location: 'Nationwide (All Districts of Bangladesh)',
    applicationDeadline: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'PUBLISHED',
    officialCircularUrl: 'http://www.bpsc.gov.bd/site/notices/47bcs-official-notice.pdf',
    applicationLink: 'http://bpsc.teletalk.com.bd',
    isFeatured: true,
    isGovernment: true,
    viewsCount: 45890,
    downloadsCount: 14200,
    description: `The Bangladesh Public Service Commission (BPSC) has officially published the 47th BCS Examination circular for recruitment to 3,460 vacant cadre positions across administration, police, foreign affairs, audit, customs, tax, health, agriculture, and general education services.

Candidates must submit applications online exclusively through the official BPSC Teletalk recruitment portal. Complete the BPSC Form-1 online, upload candidate passport photograph and signature, and remit the application fee via Teletalk pre-paid mobile SMS within 72 hours of submission.`,
    requirements: `- Must be a citizen of Bangladesh by birth.
- Minimum 4-year Bachelor's degree or Equivalent with no more than one 3rd division in academic career.
- Physical fitness standards conforming to BPSC cadre rules.
- Height: Minimum 5'4" for male candidates (5'0" for female) for Police and Ansar cadres.`,
    howToApply: `1. Visit the official BPSC web portal: http://bpsc.teletalk.com.bd
2. Select "47th BCS Examination Application Form (BPSC Form-1)".
3. Fill in all personal, educational, and cadre preference details carefully.
4. Upload recent color photo (300x300 px, max 100KB) and signature (300x80 px, max 60KB).
5. Submit the form and download the Applicant Copy with User ID.
6. Pay the BDT 700 fee via two Teletalk SMS following the format on your Applicant Copy:
   SMS 1: BCS <Space> User ID -> Send to 16222
   SMS 2: BCS <Space> YES <Space> PIN -> Send to 16222`,
  },
  {
    id: 'circ-bb-ad',
    title: 'Assistant Director (General & IT) Recruitment in Bangladesh Bank',
    slug: 'bangladesh-bank-assistant-director-ad-2026',
    organization: INITIAL_ORGANIZATIONS[1],
    category: INITIAL_CATEGORIES[1],
    vacancies: 185,
    jobType: 'FULL_TIME',
    experienceLevel: 'Entry Level / Fresher',
    educationRequirements: '4-Year Honours / Master’s in Economics, Finance, Business, CSE, EEE, Statistics, or Math.',
    ageLimit: 'Maximum 30 Years (32 Years for quota beneficiaries).',
    applicationFee: 'BDT 200 via Rocket / bKash / Nagad online payment gateway',
    salaryRange: 'Grade 9 (BDT 22,000 - 53,060) + Bank Specific Bonus & Medical Allowances',
    location: 'Bangladesh Bank Head Office & Regional Branches',
    applicationDeadline: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'PUBLISHED',
    officialCircularUrl: 'https://erecruitment.bb.org.bd/notices/ad_general_2026.pdf',
    applicationLink: 'https://erecruitment.bb.org.bd',
    isFeatured: true,
    isGovernment: false,
    viewsCount: 32150,
    downloadsCount: 9800,
    description: `Bankers Selection Committee Secretariat (BSCS), Bangladesh Bank invites online applications from eligible candidates for the post of Assistant Director (General). 

Selected candidates will play key roles in macroeconomic policy, monetary operations, foreign exchange reserve management, banking regulation, fintech innovation, and inspection.`,
    requirements: `- 4-Year Bachelor Degree with at least two first divisions/classes in public exams.
- Strong quantitative aptitude and analytical thinking.
- Proficiency in MS Office and database fundamentals.`,
    howToApply: `1. Visit the Bangladesh Bank eRecruitment portal: https://erecruitment.bb.org.bd
2. Log in using your Tracking ID/CV Identification or register a new CV account.
3. Choose the "Assistant Director (General)" posting and verify eligibility.
4. Complete the e-Application and pay the application fee online through MFS.
5. Save and print your Tracking Number and Applicant Confirmation Page.`,
  },
  {
    id: 'circ-rhd-ae',
    title: 'Assistant Engineer (Civil & Mechanical) - Roads and Highways Dept',
    slug: 'rhd-assistant-engineer-civil-mechanical-circular',
    organization: INITIAL_ORGANIZATIONS[2],
    category: INITIAL_CATEGORIES[5],
    vacancies: 94,
    jobType: 'FULL_TIME',
    experienceLevel: 'Fresher to 2 Years',
    educationRequirements: 'B.Sc. in Civil Engineering or Mechanical Engineering from BUET/RUET/CUET/KUET/IUT or recognized university.',
    ageLimit: '18 to 30 Years (32 for Freedom Fighter Quota)',
    applicationFee: 'BDT 560 via Teletalk SMS',
    salaryRange: 'National Pay Scale Grade 9 (BDT 22,000 - 53,060)',
    location: 'Various Field Divisions, Roads & Highways Department',
    applicationDeadline: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'PUBLISHED',
    officialCircularUrl: 'http://rhd.teletalk.com.bd/circular_rhd_2026.pdf',
    applicationLink: 'http://rhd.teletalk.com.bd',
    isFeatured: false,
    isGovernment: true,
    viewsCount: 18400,
    downloadsCount: 4200,
    description: `Ministry of Road Transport and Bridges, Roads and Highways Department (RHD) invites online applications for Assistant Engineer (Civil - 72, Mechanical - 22) permanent non-cadre engineering positions.`,
    requirements: `- B.Sc. in Civil/Mechanical Engineering with IEB accreditation.
- Sound knowledge of highway design standards, structural engineering, and AutoCAD.`,
    howToApply: `1. Go to http://rhd.teletalk.com.bd
2. Choose "Assistant Engineer" position.
3. Submit personal info, IEB membership number, and engineering graduation details.
4. Remit application fee within 72 hours via Teletalk.`,
  },
  {
    id: 'circ-brac-pc',
    title: 'Senior Project Coordinator (Humanitarian & Climate Resilience)',
    slug: 'brac-senior-project-coordinator-humanitarian',
    organization: INITIAL_ORGANIZATIONS[3],
    category: INITIAL_CATEGORIES[3],
    vacancies: 6,
    jobType: 'FULL_TIME',
    experienceLevel: '4 to 6 Years',
    educationRequirements: 'Master’s degree in Disaster Management, Environmental Science, Development Studies, or Social Sciences.',
    ageLimit: 'Maximum 42 Years',
    applicationFee: 'Free (No fee required)',
    salaryRange: 'Negotiable (BDT 85,000 - 1,20,000) + Provident Fund, Gratuity, Health Insurance',
    location: 'Cox’s Bazar & Coastal Field Offices',
    applicationDeadline: new Date(Date.now() + 24 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'PUBLISHED',
    officialCircularUrl: 'https://www.brac.net/notices/pc_humanitarian_2026.pdf',
    applicationLink: 'https://www.brac.net/careers/job-detail/humanitarian-coordinator-2026',
    isFeatured: false,
    isGovernment: false,
    viewsCount: 9200,
    downloadsCount: 1500,
    description: `BRAC Humanitarian Crisis Management Programme (HCMP) is seeking dynamic Project Coordinators to lead field disaster preparedness, climate emergency response, and community-led adaptation initiatives.`,
    requirements: `- Minimum 4 years experience in INGO/NGO project implementation.
- Fluency in English and Bangla; knowledge of Chittagonian/Rohingya dialect is advantageous.`,
    howToApply: `1. Visit BRAC Official Careers Page: https://www.brac.net/careers
2. Click "Apply Online" on the Senior Project Coordinator job posting.
3. Attach your updated resume and cover letter detailing relevant project experience.`,
  },
  {
    id: 'circ-gp-lead-dev',
    title: 'Lead Full-Stack Cloud & Next.js Engineer - Digital Innovation',
    slug: 'grameenphone-lead-full-stack-cloud-engineer',
    organization: INITIAL_ORGANIZATIONS[4],
    category: INITIAL_CATEGORIES[2],
    vacancies: 4,
    jobType: 'FULL_TIME',
    experienceLevel: '3 to 5 Years',
    educationRequirements: 'B.Sc. in Computer Science & Engineering, Software Engineering, or equivalent experience.',
    ageLimit: 'Not restricted',
    applicationFee: 'Free (No application fee)',
    salaryRange: 'BDT 1,40,000 - 2,20,000 / month + Annual Incentive Bonus',
    location: 'GPHouse, Bashundhara R/A, Dhaka (Hybrid)',
    applicationDeadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'PUBLISHED',
    officialCircularUrl: 'https://www.grameenphone.com/about/careers/lead-engineer-notice.pdf',
    applicationLink: 'https://telenor.wd3.myworkdayjobs.com/GrameenphoneCareers',
    isFeatured: true,
    isGovernment: false,
    viewsCount: 22400,
    downloadsCount: 3600,
    description: `Grameenphone is looking for passionate Lead Full-Stack Engineers with deep expertise in Next.js, TypeScript, Node.js, and PostgreSQL/Cloud Architecture to build high-scale digital customer products.`,
    requirements: `- 3+ years architecting web platforms with Next.js/React, TypeScript, and modern APIs.
- Experience with microservices, Docker, Kubernetes, and AWS/GCP.
- Deep understanding of database modeling, Prisma or Drizzle ORM, and high-concurrency caching.`,
    howToApply: `1. Apply directly through the Telenor Workday portal: https://telenor.wd3.myworkdayjobs.com/GrameenphoneCareers
2. Submit your LinkedIn profile, GitHub repository portfolio, and CV.`,
  },
  {
    id: 'circ-sonali-off',
    title: 'Senior Officer & Officer (General & Cash) - Combined 8 Banks',
    slug: 'combined-8-banks-officer-cash-circular-2026',
    organization: INITIAL_ORGANIZATIONS[5],
    category: INITIAL_CATEGORIES[1],
    vacancies: 2450,
    jobType: 'FULL_TIME',
    experienceLevel: 'Fresher / Entry Level',
    educationRequirements: 'Post Graduate / 4-Year Bachelor Degree in any discipline with no 3rd division.',
    ageLimit: '30 Years (32 for quota holders)',
    applicationFee: 'BDT 200 via Dutch-Bangla Bank Rocket Gateway',
    salaryRange: 'National Pay Scale Grade 10 (BDT 16,000 - 38,640) + Bank Festival Bonuses',
    location: 'All Districts of Bangladesh',
    applicationDeadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    publishedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'PUBLISHED',
    officialCircularUrl: 'https://erecruitment.bb.org.bd/combined_8_banks_circular.pdf',
    applicationLink: 'https://erecruitment.bb.org.bd',
    isFeatured: true,
    isGovernment: false,
    viewsCount: 51200,
    downloadsCount: 18900,
    description: `Under Bankers Selection Committee Secretariat, 2,450 vacancies across Sonali Bank, Janata Bank, Agrani Bank, Rupali Bank, Bangladesh Development Bank, Krishi Bank, Rajshahi Krishi Unnayan Bank, and Ansar VDP Bank are announced.`,
    requirements: `- Minimum 4-year degree or Master's degree.
- Must fulfill age requirement on the circular publication date.`,
    howToApply: `1. Apply through Bangladesh Bank e-Recruitment: https://erecruitment.bb.org.bd
2. Remit the fee via Rocket. Print tracking page.`,
  },
];

// In-Memory store for instant responsiveness & sync fallback
let runtimeCirculars: CircularData[] = [...INITIAL_CIRCULARS];
let runtimeBookmarks: { [userId: string]: string[] } = {
  'user-demo': ['circ-47-bcs', 'circ-bb-ad'],
};
let runtimeApplications: { [key: string]: any } = {
  'user-demo_circ-47-bcs': {
    id: 'app-demo-1',
    userId: 'user-demo',
    circularId: 'circ-47-bcs',
    appliedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    rollNumber: 'BCS-2026-884920',
    trackingNotes: 'Fee BDT 700 paid via Teletalk SMS. Applied for Admin and Foreign Affairs cadres.',
    status: 'APPLIED',
    examDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    admitCardUrl: 'http://bpsc.teletalk.com.bd/admit-card-download',
  },
};

export async function getAllCirculars(filters?: {
  query?: string;
  category?: string;
  orgType?: string;
  isGovernment?: boolean;
  status?: string;
}): Promise<CircularData[]> {
  try {
    const dbCirculars = await prisma.jobCircular.findMany({
      include: {
        organization: true,
        category: true,
      },
      orderBy: { publishedAt: 'desc' },
    });

    if (dbCirculars && dbCirculars.length > 0) {
      return dbCirculars.map((c: any) => ({
        id: c.id,
        title: c.title,
        slug: c.slug,
        organization: {
          id: c.organization.id,
          name: c.organization.name,
          slug: c.organization.slug,
          logo: c.organization.logo || undefined,
          type: c.organization.type,
          verified: c.organization.verified,
          location: c.organization.location || undefined,
          website: c.organization.website || undefined,
        },
        category: {
          id: c.category.id,
          name: c.category.name,
          slug: c.category.slug,
          icon: c.category.icon || undefined,
        },
        vacancies: c.vacancies,
        jobType: c.jobType,
        experienceLevel: c.experienceLevel || undefined,
        educationRequirements: c.educationRequirements || undefined,
        ageLimit: c.ageLimit || undefined,
        applicationFee: c.applicationFee || undefined,
        salaryRange: c.salaryRange || undefined,
        location: c.location,
        applicationDeadline: c.applicationDeadline.toISOString(),
        publishedAt: c.publishedAt.toISOString(),
        status: c.status as any,
        officialCircularUrl: c.officialCircularUrl || undefined,
        applicationLink: c.applicationLink,
        isFeatured: c.isFeatured,
        isGovernment: c.isGovernment,
        viewsCount: c.viewsCount,
        downloadsCount: c.downloadsCount,
        description: c.description,
        requirements: c.requirements || undefined,
        howToApply: c.howToApply || undefined,
        circularNoticeImage: c.circularNoticeImage || undefined,
      }));
    }
  } catch {
    // Return runtime dataset fallback
  }

  let results = [...runtimeCirculars];

  if (filters?.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.organization.name.toLowerCase().includes(q) ||
        c.category.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }

  if (filters?.category) {
    results = results.filter((c) => c.category.slug === filters.category);
  }

  if (filters?.orgType) {
    results = results.filter((c) => c.organization.type.toUpperCase() === filters.orgType?.toUpperCase());
  }

  if (filters?.isGovernment !== undefined) {
    results = results.filter((c) => c.isGovernment === filters.isGovernment);
  }

  return results;
}

export async function getCircularBySlug(slug: string): Promise<CircularData | null> {
  const all = await getAllCirculars();
  return all.find((c) => c.slug === slug || c.id === slug) || null;
}

export async function getPersonalApplications(userId: string) {
  try {
    const apps = await prisma.personalApplication.findMany({
      where: { userId },
      include: {
        circular: {
          include: { organization: true, category: true },
        },
      },
      orderBy: { appliedDate: 'desc' },
    });

    if (apps && apps.length > 0) return apps;
  } catch {
    // fallback
  }

  const userApps = Object.values(runtimeApplications).filter((a) => a.userId === userId);
  return userApps.map((a) => {
    const circ = runtimeCirculars.find((c) => c.id === a.circularId);
    return {
      ...a,
      circular: circ,
    };
  });
}

export async function getSavedBookmarks(userId: string): Promise<CircularData[]> {
  const all = await getAllCirculars();
  const bookmarkedIds = runtimeBookmarks[userId] || [];
  return all.filter((c) => bookmarkedIds.includes(c.id));
}

export function savePersonalApplication(data: {
  userId: string;
  circularId: string;
  rollNumber?: string;
  trackingNotes?: string;
  status: string;
  examDate?: string;
  admitCardUrl?: string;
}) {
  const key = `${data.userId}_${data.circularId}`;
  runtimeApplications[key] = {
    id: `app-${Date.now()}`,
    userId: data.userId,
    circularId: data.circularId,
    appliedDate: new Date().toISOString(),
    rollNumber: data.rollNumber || null,
    trackingNotes: data.trackingNotes || null,
    status: data.status || 'APPLIED',
    examDate: data.examDate ? new Date(data.examDate).toISOString() : null,
    admitCardUrl: data.admitCardUrl || null,
  };
  return runtimeApplications[key];
}

export function toggleBookmarkInStore(userId: string, circularId: string): boolean {
  if (!runtimeBookmarks[userId]) {
    runtimeBookmarks[userId] = [];
  }

  const index = runtimeBookmarks[userId].indexOf(circularId);
  if (index > -1) {
    runtimeBookmarks[userId].splice(index, 1);
    return false; // Removed
  } else {
    runtimeBookmarks[userId].push(circularId);
    return true; // Added
  }
}

export function isCircularBookmarked(userId: string, circularId: string): boolean {
  return runtimeBookmarks[userId]?.includes(circularId) || false;
}

export function addOrUpdateCircular(circular: CircularData) {
  const index = runtimeCirculars.findIndex((c) => c.id === circular.id || c.slug === circular.slug);
  if (index > -1) {
    runtimeCirculars[index] = circular;
  } else {
    runtimeCirculars.unshift(circular);
  }
}

export function deleteCircularFromStore(id: string) {
  runtimeCirculars = runtimeCirculars.filter((c) => c.id !== id);
}
