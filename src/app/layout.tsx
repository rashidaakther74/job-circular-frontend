import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'CareerPulse | Verified Job Circulars & Career Notice Portal',
  description:
    'The premier job information & circular publishing portal in Bangladesh. Browse verified government job circulars, bank recruitment notices, autonomous body announcements, and private vacancies.',
  keywords: [
    'Job Circular',
    'Govt Job Circular',
    'BCS Circular',
    'Bank Job Circular',
    'Teletalk Jobs',
    'Bangladesh Bank Recruitment',
    'Career Portal',
    'Employment Notice',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
