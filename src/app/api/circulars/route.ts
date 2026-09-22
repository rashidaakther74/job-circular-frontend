import { NextResponse } from 'next/server';
import { getAllCirculars } from '@/lib/data-store';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || undefined;
  const category = searchParams.get('category') || undefined;
  const orgType = searchParams.get('orgType') || undefined;
  const isGovernment = searchParams.get('isGovernment') === 'true' ? true : undefined;

  const circulars = await getAllCirculars({
    query,
    category,
    orgType,
    isGovernment,
  });

  return NextResponse.json({
    success: true,
    total: circulars.length,
    data: circulars,
  });
}
