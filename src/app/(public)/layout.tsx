import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { getCurrentUser } from '@/lib/auth';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentUser = await getCurrentUser();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 
        UrgentTicker আলাদা করে রাখার দরকার নেই, কারণ এটি এখন 
        সরাসরি Navbar-এর ফিক্সড হেডারের ভেতরে সুন্দরভাবে এম্বেড করা আছে।
      */}
      <Navbar currentUser={currentUser} />

      <main style={{ flex: 1 }}>{children}</main>

      {/* 
        TeamSection-টি সব পেজের নিচে না রেখে প্রফেশনাল নিয়মে 
        একটি ডেডিকেটেড /about পেজে রাখা সেরা।
      */}
      <Footer />
    </div>
  );
}