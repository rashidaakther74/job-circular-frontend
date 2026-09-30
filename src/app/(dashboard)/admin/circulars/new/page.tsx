import Link from 'next/link';
import { ArrowLeft } from '@/components/common/Icons';
import { apiClient } from '@/lib/api-client';
import { getAccessToken, getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import CreateCircularForm from './CreateCircularForm';

export const revalidate = 0;

export default async function PostNewCircularPage() {
  const token = await getAccessToken();
  const user = await getCurrentUser();

  if (!token || !user) {
    redirect('/login?redirect=/admin/circulars/new');
  }

  const [orgsRes, categoriesRes, educationsRes, locationsRes] = await Promise.all([
    apiClient.getOrganizations({ limit: 100 }),
    apiClient.getCategories(),
    apiClient.getEducationLevels(),
    apiClient.getLocations(),
  ]);

  const organizations = orgsRes.data || [];
  const categories = categoriesRes.data || [];
  const educationLevels = educationsRes.data || [];
  const locations = locationsRes.data || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '1.5rem',
      }}>
        <Link href="/admin/circulars" className="btn btn-ghost btn-sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.2rem' }}>
            Publish New Job Circular
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Create and publish verified recruitment notices directly to the backend database.
          </p>
        </div>
      </div>

      <CreateCircularForm
        organizations={organizations}
        categories={categories}
        educationLevels={educationLevels}
        locations={locations}
      />
    </div>
  );
}
