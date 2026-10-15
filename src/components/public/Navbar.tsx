'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  Bookmark,
  Shield,
  Menu,
  X,
} from '@/components/common/Icons';
import {
  ChevronDown,
  LogOut,
  LayoutDashboard,
} from 'lucide-react';
import { UserSession } from '@/lib/auth';
import { Logo } from '@/utils/logo';
import UrgentTicker from './UrgentTicker';
import { logoutAction } from '@/actions/authActions';

export default function Navbar({ currentUser }: { currentUser?: UserSession | null }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutAction();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUserDropdownOpen(false);
      window.location.reload();
    }
  };

  const dashboardHref =
    currentUser?.role === 'ADMIN' || currentUser?.role === 'PUBLISHER'
      ? '/admin'
      : '/user';

  const dashboardLabel =
    currentUser?.role === 'ADMIN' || currentUser?.role === 'PUBLISHER'
      ? 'Admin Dashboard'
      : 'Candidate Dashboard';

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'All Circulars', href: '/circulars' },
    { name: 'Categories', href: '/categories' },
    { name: 'Organizations', href: '/organizations' },
    { name: 'About', href: '/about' },
  ];

  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 9999,
          background: 'var(--bg-card)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <UrgentTicker />

        <header
          style={{
            background: 'var(--bg-card)',
            borderBottom: '1px solid var(--border-subtle)',
            boxShadow: '0 2px 4px rgba(15, 23, 42, 0.03)',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: '4.5rem',
              maxWidth: '1240px',
              margin: '0 auto',
              padding: '0 1.25rem',
            }}
          >
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                userSelect: 'none',
              }}
            >
              <Logo />
            </Link>

            <nav
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.25rem 0.35rem',
                background: 'var(--bg-subtle)',
                borderRadius: '999px',
                border: '1px solid var(--border-subtle)',
              }}
              className="desktop-nav"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                      background: isActive
                        ? 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)'
                        : 'transparent',
                      padding: '0.45rem 1.1rem',
                      borderRadius: '999px',
                      textDecoration: 'none',
                      boxShadow: isActive ? '0 3px 12px rgba(37, 99, 235, 0.25)' : 'none',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <Link
                href="/circulars"
                style={{
                  display: 'none',
                  alignItems: 'center',
                  gap: '0.45rem',
                  color: 'var(--text-secondary)',
                  fontSize: '0.825rem',
                  fontWeight: 500,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  padding: '0.45rem 0.85rem',
                  textDecoration: 'none',
                }}
                id="quick-search-btn"
              >
                <Search size={14} style={{ color: '#2563EB' }} />
                <span>Search</span>
                <kbd
                  style={{
                    fontSize: '0.68rem',
                    background: 'var(--bg-subtle)',
                    padding: '1px 5px',
                    borderRadius: '4px',
                    color: 'var(--text-secondary)',
                    marginLeft: '0.2rem',
                  }}
                >
                  ⌘K
                </kbd>
              </Link>

              {currentUser ? (
                <div style={{ position: 'relative' }} ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      padding: '0.4rem 0.75rem 0.4rem 0.5rem',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '999px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                      }}
                    >
                      {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                    </div>

                    <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                        {currentUser.name?.split(' ')[0] || 'Account'}
                      </span>
                      <span style={{ fontSize: '0.68rem', fontWeight: 600, color: '#2563EB' }}>
                        {currentUser.role || 'Member'}
                      </span>
                    </div>

                    <ChevronDown size={14} style={{ color: 'var(--text-secondary)', marginLeft: '0.2rem' }} />
                  </button>

                  {userDropdownOpen && (
                    <div
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: 'calc(100% + 0.6rem)',
                        width: '230px',
                        background: 'var(--bg-card)',
                        borderRadius: '12px',
                        border: '1px solid var(--border-subtle)',
                        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.05)',
                        padding: '0.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.25rem',
                        zIndex: 1000,
                      }}
                    >
                      <div
                        style={{
                          padding: '0.6rem 0.75rem',
                          borderBottom: '1px solid var(--border-subtle)',
                          marginBottom: '0.25rem',
                        }}
                      >
                        <div style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {currentUser.name}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', wordBreak: 'break-all' }}>
                          {currentUser.email || 'Authorized Account'}
                        </div>
                      </div>

                      <Link
                        href={dashboardHref}
                        onClick={() => setUserDropdownOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.55rem 0.75rem',
                          fontSize: '0.825rem',
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                          textDecoration: 'none',
                          borderRadius: '8px',
                          background: 'var(--secondary-light)',
                        }}
                      >
                        {currentUser.role === 'ADMIN' || currentUser.role === 'PUBLISHER' ? (
                          <Shield size={15} color="#2563EB" />
                        ) : (
                          <LayoutDashboard size={15} color="#2563EB" />
                        )}
                        <span>{dashboardLabel}</span>
                      </Link>

                      <Link
                        href="/user/bookmarks"
                        onClick={() => setUserDropdownOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.55rem 0.75rem',
                          fontSize: '0.825rem',
                          fontWeight: 500,
                          color: 'var(--text-secondary)',
                          textDecoration: 'none',
                          borderRadius: '8px',
                        }}
                      >
                        <Bookmark size={15} color="#64748B" />
                        <span>Saved Notices</span>
                      </Link>

                      <div style={{ height: '1px', background: 'var(--bg-subtle)', margin: '0.25rem 0' }} />

                      <button
                        type="button"
                        onClick={handleLogout}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.55rem 0.75rem',
                          fontSize: '0.825rem',
                          fontWeight: 600,
                          color: '#DC2626',
                          background: 'transparent',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <LogOut size={15} color="#DC2626" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.6rem 2.2rem',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                    borderRadius: '0px',
                    border: 'none',
                    textDecoration: 'none',
                    letterSpacing: '0.01em',
                    boxShadow: '0 4px 14px rgba(37, 99, 235, 0.28)',
                  }}
                >
                  <span>Sign In</span>
                </Link>
              )}

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  padding: '0.45rem',
                  color: 'var(--text-primary)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                className="mobile-menu-btn"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </header>

        {mobileMenuOpen && (
          <div
            style={{
              background: 'var(--bg-card)',
              borderBottom: '1px solid var(--border-subtle)',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    fontSize: '0.925rem',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? '#FFFFFF' : '#0F172A',
                    padding: '0.6rem 0.9rem',
                    borderRadius: '6px',
                    background: isActive
                      ? 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)'
                      : 'transparent',
                    textDecoration: 'none',
                  }}
                >
                  {link.name}
                </Link>
              );
            })}

            {currentUser && (
              <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '0.5rem', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#2563EB',
                    textDecoration: 'none',
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                  }}
                >
                  {currentUser.role === 'ADMIN' || currentUser.role === 'PUBLISHER' ? (
                    <Shield size={15} />
                  ) : (
                    <LayoutDashboard size={15} />
                  )}
                  {dashboardLabel}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#DC2626',
                    background: 'transparent',
                    border: 'none',
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            )}
          </div>
        )}

        <style jsx>{`
          @media (min-width: 768px) {
            .desktop-nav {
              display: flex !important;
            }
            .mobile-menu-btn {
              display: none !important;
            }
            #quick-search-btn {
              display: inline-flex !important;
            }
          }
        `}</style>
      </div>

      <div style={{ height: '7rem', width: '100%' }} />
    </>
  );
}