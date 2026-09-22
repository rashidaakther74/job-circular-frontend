import { NextResponse } from 'next/server';
import { getAllCirculars, INITIAL_CATEGORIES, INITIAL_ORGANIZATIONS } from '@/lib/data-store';

export async function GET() {
  const circulars = await getAllCirculars();
  const totalVacancies = circulars.reduce((acc, c) => acc + c.vacancies, 0);
  const govtCirculars = circulars.filter((c) => c.isGovernment).length;
  const bankCirculars = circulars.filter((c) => c.organization.type === 'BANK').length;

  return NextResponse.json({
    success: true,
    stats: {
      totalCirculars: circulars.length,
      totalVacancies,
      govtCirculars,
      bankCirculars,
      totalCategories: INITIAL_CATEGORIES.length,
      totalOrganizations: INITIAL_ORGANIZATIONS.length,
      dailyVisitors: '84,500+',
    },
  });
}
