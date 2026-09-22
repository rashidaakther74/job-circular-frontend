'use client';

import Link from 'next/link';
import { Briefcase, ShieldCheck, ExternalLink, Mail, Phone, MapPin, Heart } from '@/components/common/Icons';

export default function Footer() {
  return (
    <footer style={{
      background: '#070A12',
      borderTop: '1px solid var(--border-subtle)',
      paddingTop: '4rem',
      paddingBottom: '2.5rem',
      marginTop: '5rem',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          marginBottom: '3.5rem',
        }}>
          {/* Brand & Purpose */}
          <div style={{ maxWidth: '320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <div style={{
                width: '2.2rem',
                height: '2.2rem',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
              }}>
                <Briefcase size={18} />
              </div>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: '#FFFFFF',
              }}>
                CareerPulse
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              The trusted destination for verified government job circulars, bank recruitment notices, autonomous body announcements, and top private vacancies in Bangladesh.
            </p>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.75rem',
              color: '#10B981',
              background: 'rgba(16, 185, 129, 0.1)',
              padding: '0.35rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
            }}>
              <ShieldCheck size={14} /> Official Sources & Verified Notices Only
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Categories
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <li><Link href="/circulars?category=government-ministry" style={{ color: 'inherit' }}>Government & Ministry</Link></li>
              <li><Link href="/circulars?category=bank-financial" style={{ color: 'inherit' }}>Banking & Finance</Link></li>
              <li><Link href="/circulars?category=it-software" style={{ color: 'inherit' }}>IT & Software Jobs</Link></li>
              <li><Link href="/circulars?category=ngo-development" style={{ color: 'inherit' }}>NGO & Development</Link></li>
              <li><Link href="/circulars?category=engineering-construction" style={{ color: 'inherit' }}>Engineering & Construction</Link></li>
            </ul>
          </div>

          {/* Official Portals */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Official Recruit Portals
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <li><a href="http://www.bpsc.gov.bd" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'inherit' }}>BPSC Official <ExternalLink size={12} /></a></li>
              <li><a href="http://bpsc.teletalk.com.bd" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'inherit' }}>Teletalk AllJobs <ExternalLink size={12} /></a></li>
              <li><a href="https://erecruitment.bb.org.bd" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'inherit' }}>Bangladesh Bank eRecruit <ExternalLink size={12} /></a></li>
              <li><a href="http://mopa.gov.bd" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'inherit' }}>Ministry of Public Admin <ExternalLink size={12} /></a></li>
            </ul>
          </div>

          {/* Legal / Disclaimer */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Information Notice
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              CareerPulse is an independent job-information notice publisher. We do not charge candidates for applications. All application submissions and fee remittances are conducted directly through the respective official employer websites and authorized gateways.
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
        }}>
          <div>
            © {new Date().getFullYear()} CareerPulse. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/circulars" style={{ color: 'inherit' }}>All Notices</Link>
            <Link href="/categories" style={{ color: 'inherit' }}>Categories</Link>
            <Link href="/organizations" style={{ color: 'inherit' }}>Organizations</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
