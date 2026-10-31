'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  FolderTree,
  MapPin,
  GraduationCap,
  Building2,
  ShieldCheck,
  LockKeyhole,
  ArrowLeft,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { logoutAction } from '@/actions/authActions';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutAction();
    } catch {
    } finally {
      window.location.href = '/login';
    }
  };

  const navItems = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Users', href: '/admin/users', icon: Users },
    { label: 'Categories', href: '/admin/categories', icon: FolderTree },
    { label: 'Locations', href: '/admin/locations', icon: MapPin },
    { label: 'Education Levels', href: '/admin/education-levels', icon: GraduationCap },
    { label: 'Organizations', href: '/admin/organizations', icon: Building2 },
    { label: 'Security & Privacy', href: '/admin/security', icon: LockKeyhole },
  ];

  return (
    <>
      <style jsx global>{`
        /* বেস লেআউট */
        .admin-wrapper {
          display: flex;
          min-height: 100vh;
          background-color: #F8FAFC;
          font-family: Inter, system-ui, -apple-system, sans-serif;
          box-sizing: border-box;
        }

        /* সাইডবার ডেস্কটপ স্টাইল */
        .admin-sidebar {
          width: 260px;
          height: 100vh;
          background-color: #FFFFFF;
          border-right: 1px solid #E2E8F0;
          display: flex;
          flex-direction: column;
          justifyContent: space-between;
          flex-shrink: 0;
          box-sizing: border-box;
          padding: 2.25rem 1.25rem 1.75rem 1.25rem;
          position: sticky;
          top: 0;
          left: 0;
          z-index: 40;
          transition: transform 0.25s ease-in-out;
        }

        /* মূল কনটেন্ট এরিয়া */
        .admin-content-area {
          flex: 1;
          min-width: 0;
          box-sizing: border-box;
          overflow-y: auto;
          height: 100vh;
          padding: 1.5rem 2rem 3rem 2rem;
        }

        /* মোবাইল টপবার */
        .admin-mobile-header {
          display: none;
        }

        /* মোবাইল ও ট্যাবলেট মিডিয়া কোয়েরি (স্ক্রিন ৯০০px এর নিচে হলে) */
        @media (max-width: 900px) {
          .admin-wrapper {
            flex-direction: column;
          }

          .admin-mobile-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: #FFFFFF;
            padding: 0.85rem 1.25rem;
            border-bottom: 1px solid #E2E8F0;
            position: sticky;
            top: 0;
            z-index: 50;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
          }

          .admin-sidebar {
            position: fixed;
            top: 0;
            bottom: 0;
            left: 0;
            height: 100vh;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15);
            transform: ${isMobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)'};
          }

          .admin-content-area {
            height: auto;
            overflow-y: visible;
            padding: 1rem 1rem 3rem 1rem;
          }
        }
      `}</style>

      <div className="admin-wrapper">
        {/* ================= মোবাইল টপবার ================= */}
        <header className="admin-mobile-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: '#2563EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}>
              <ShieldCheck size={18} />
            </div>
            <div>
              <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}>
                CAREERPULSE
              </span>
              <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>
                Admin Panel
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              padding: '0.45rem',
              borderRadius: '8px',
              backgroundColor: '#F1F5F9',
              border: '1px solid #E2E8F0',
              color: '#334155',
              cursor: 'pointer'
            }}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {/* ================= ক্লাসিক হোয়াইট সাইডবার ================= */}
        <aside className="admin-sidebar">
          <div>
            {/* ব্র্যান্ডিং লোগো ও হেডার (পর্যাপ্ত মার্জিন সহ) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              marginBottom: '2.25rem',
              padding: '0 0.35rem'
            }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                flexShrink: 0
              }}>
                <ShieldCheck size={22} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  color: '#2563EB',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  lineHeight: 1.1,
                  marginBottom: '2px'
                }}>
                  CAREERPULSE
                </span>
                <h2 style={{
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  color: '#0F172A',
                  margin: 0,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2
                }}>
                  Admin Panel
                </h2>
              </div>
            </div>

            {/* মেনু লিঙ্কসমূহ */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      padding: '0.72rem 1rem',
                      borderRadius: '10px',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      transition: 'all 0.15s ease',
                      backgroundColor: isActive ? '#EFF6FF' : 'transparent',
                      color: isActive ? '#1D4ED8' : '#64748B',
                      border: isActive ? '1px solid #DBEAFE' : '1px solid transparent',
                      boxSizing: 'border-box'
                    }}
                  >
                    <Icon size={18} style={{ color: isActive ? '#2563EB' : '#94A3B8', flexShrink: 0 }} />
                    <span style={{ whiteSpace: 'nowrap' }}>{item.label}</span>
                  </Link>
                );
              })}

              {/* সাইন আউট বাটন */}
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '0.72rem 1rem',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#DC2626',
                  backgroundColor: '#FEF2F2',
                  border: '1px solid #FEE2E2',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  marginTop: '0.65rem',
                  transition: 'all 0.15s ease',
                  boxSizing: 'border-box'
                }}
              >
                <LogOut size={18} style={{ color: '#DC2626', flexShrink: 0 }} />
                <span>Sign Out</span>
              </button>
            </nav>
          </div>

          {/* ব্যাক টু ওয়েবসাইট লিঙ্ক */}
          <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '1.25rem', marginTop: '1.5rem' }}>
            <Link
              href="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px',
                color: '#64748B',
                textDecoration: 'none',
                fontSize: '0.84rem',
                fontWeight: 600,
                backgroundColor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                transition: 'all 0.15s ease'
              }}
            >
              <ArrowLeft size={16} style={{ flexShrink: 0 }} />
              <span>Back to Website</span>
            </Link>
          </div>
        </aside>

        {/* মোবাইলের ব্যাকড্রপ */}
        {isMobileMenuOpen && (
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.4)',
              backdropFilter: 'blur(2px)',
              zIndex: 35
            }}
          />
        )}

        {/* ================= মূল কনটেন্ট এরিয়া ================= */}
        <main className="admin-content-area">
          <div style={{ maxWidth: '1240px', margin: '0 auto', width: '100%' }}>
            {children}
          </div>
        </main>
      </div>
    </>
  );
}