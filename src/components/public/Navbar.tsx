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

export default function Navbar({ currentUser }: { currentUser?: UserSession | null }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'All Circulars', href: '/circulars' },
    { name: 'Categories', href: '/categories' },
    { name: 'Organizations', href: '/organizations' },
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'white',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid #E2E8F0',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '4.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1.25rem'
      }}>
        {/* আপনার কাস্টম ব্র্যান্ড লোগো কম্পোনেন্ট */}
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            textDecoration: 'none',
            userSelect: 'none'
          }}
        >
          <Logo />
        </Link>

        {/* Desktop Navigation Links with matching Active Accent */}
        <nav style={{
          display: 'none',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.25rem 0.35rem',
          background: '#F8FAFC',
          borderRadius: '999px',
          border: '1px solid #E2E8F0',
        }} className="desktop-nav">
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
                  background: isActive ? 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)' : 'transparent',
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

        {/* Right Actions & Auth Button */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
        }}>
          {/* Quick Search Shortcut */}
          <Link
            href="/circulars"
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '0.45rem',
              color: '#475569',
              fontSize: '0.825rem',
              fontWeight: 500,
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              borderRadius: '6px',
              padding: '0.45rem 0.85rem',
              textDecoration: 'none',
              transition: 'border-color 0.15s ease',
            }}
            id="quick-search-btn"
          >
            <Search size={14} style={{ color: '#2563EB' }} />
            <span>Search</span>
            <kbd style={{
              fontSize: '0.68rem',
              background: '#E2E8F0',
              padding: '1px 5px',
              borderRadius: '4px',
              color: '#334155',
              marginLeft: '0.2rem'
            }}>⌘K</kbd>
          </Link>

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
                borderRadius: '0px', // শার্প কর্নার
                border: 'none',
                textDecoration: 'none',
                letterSpacing: '0.01em',
                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.28)',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.42)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 99, 235, 0.28)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Sign In</span>
            </Link>
          )}

          {/* Mobile Menu Toggle Button */}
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

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}>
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
                  background: isActive ? 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)' : 'transparent',
                  textDecoration: 'none',
                }}
              >
                {link.name}
              </Link>
            );
          })}

          <div style={{ borderTop: '1px solid #E2E8F0', marginTop: '0.5rem', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link
              href="/user/bookmarks"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#334155',
                textDecoration: 'none',
                padding: '0.5rem 0.75rem',
                fontSize: '0.875rem',
              }}
            >
              <Bookmark size={15} style={{ color: '#2563EB' }} /> My Saved Circulars
            </Link>
            <Link
              href="/user"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#334155',
                textDecoration: 'none',
                padding: '0.5rem 0.75rem',
                fontSize: '0.875rem',
              }}
            >
              <User size={15} style={{ color: '#2563EB' }} /> My Application Tracker
            </Link>
          </div>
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
    </header>
  );
}