import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import UrgentTicker from '@/components/public/UrgentTicker';
import { getCurrentUser } from '@/lib/auth';
import TeamSection from '@/components/home/TeamSection';


export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentUser = await getCurrentUser();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <UrgentTicker />
      <Navbar currentUser={currentUser} />
      <main style={{ flex: 1 }}>{children}</main>
      <TeamSection />
      <Footer />
    </div>
  );
}
