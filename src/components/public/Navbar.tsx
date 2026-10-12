'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  Bookmark,
  User,
  Shield,
  Menu,
  X,
} from '@/components/common/Icons';
import { UserSession } from '@/lib/auth';
import { Logo } from '@/utils/logo';
import UrgentTicker from './UrgentTicker';

export default function Navbar({ currentUser }: { currentUser?: UserSession | null }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'All Circulars', href: '/circulars' },
    { name: 'Categories', href: '/categories' },
    { name: 'Organizations', href: '/organizations' },
    { name: 'About', href: '/about' },
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          zIndex: 999,
          background: '#FFFFFF',
          margin: 0,
          padding: 0,
        }}
      >
        {/* Top Ticker */}
        <UrgentTicker />

        {/* Main Navbar */}
        <div
          style={{
            background: '#FFFFFF',
            borderBottom: '1px solid #E2E8F0',
            boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: '4.5rem',
              maxWidth: '1200px',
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

            {/* Desktop Navigation Links */}
            <nav
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.25rem 0.35rem',
                background: '#F8FAFC',
                borderRadius: '999px',
                border: '1px solid #E2E8F0',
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
                      color: isActive ? '#FFFFFF' : '#475569',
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

            {/* Right Buttons */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              {currentUser ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  {(currentUser.role === 'ADMIN' || currentUser.role === 'PUBLISHER') && (
                    <Link
                      href="/admin"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        border: '1px solid #E2E8F0',
                        color: '#0F172A',
                        padding: '0.45rem 0.85rem',
                        borderRadius: '6px',
                        fontSize: '0.825rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        background: '#FFFFFF',
                      }}
                    >
                      <Shield size={14} style={{ color: '#2563EB' }} /> Admin
                    </Link>
                  )}

                  <Link
                    href="/user"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: '#FFFFFF',
                      padding: '0.5rem 1.05rem',
                      borderRadius: '0px',
                      fontSize: '0.825rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
                      boxShadow: '0 3px 10px rgba(37, 99, 235, 0.25)',
                    }}
                  >
                    <User size={14} /> {currentUser.name.split(' ')[0]}
                  </Link>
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
                  color: '#0F172A',
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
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
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            style={{
              background: '#FFFFFF',
              borderBottom: '1px solid #E2E8F0',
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
          }
        `}</style>
      </header>

      {/* Spacer ta ekdom eksathe fit korar jonno */}
      <div style={{ height: '7rem', width: '100%' }} />
    </>
  );
}