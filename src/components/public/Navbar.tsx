'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Briefcase, 
  Search, 
  Bookmark, 
  User, 
  Shield, 
  Menu, 
  X, 
  PlusCircle,
  Building,
  Layers,
  Sparkles
} from '@/components/common/Icons';
import { UserSession } from '@/lib/auth';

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
      background: 'rgba(11, 15, 25, 0.85)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '4.5rem',
      }}>
        {/* Brand Logo */}
        <Link href="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          textDecoration: 'none',
        }}>
          <div style={{
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)',
          }}>
            <Briefcase size={22} />
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, #FFFFFF 40%, #10B981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              CareerPulse
            </div>
            <div style={{
              fontSize: '0.65rem',
              fontWeight: 600,
              color: 'var(--text-muted)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginTop: '-2px',
            }}>
              Circular Publishing Portal
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav style={{
          display: 'none',
          alignItems: 'center',
          gap: '2rem',
        }} className="desktop-nav">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: '0.925rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#10B981' : 'var(--text-secondary)',
                  position: 'relative',
                  padding: '0.5rem 0',
                }}
              >
                {link.name}
                {isActive && (
                  <span style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '2px',
                    background: '#10B981',
                    borderRadius: 'var(--radius-full)',
                  }} />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions & User Menu */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <Link
            href="/circulars"
            className="btn btn-ghost btn-sm"
            style={{ display: 'none' }}
            id="quick-search-btn"
          >
            <Search size={16} /> Search
          </Link>

          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {currentUser.role === 'ADMIN' || currentUser.role === 'PUBLISHER' ? (
                <Link
                  href="/admin"
                  className="btn btn-outline btn-sm"
                  style={{ borderColor: '#10B981', color: '#10B981' }}
                >
                  <Shield size={16} /> Admin Portal
                </Link>
              ) : null}

              <Link
                href="/user"
                className="btn btn-secondary btn-sm"
              >
                <User size={16} /> {currentUser.name.split(' ')[0]}
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Link
                href="/login"
                className="btn btn-outline btn-sm"
              >
                Sign In
              </Link>
              <Link
                href="/login"
                className="btn btn-primary btn-sm"
              >
                Demo Access
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn btn-ghost btn-sm mobile-menu-btn"
            style={{ padding: '0.5rem' }}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-strong)',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: pathname === link.href ? '#10B981' : 'var(--text-primary)',
                padding: '0.5rem 0',
              }}
            >
              {link.name}
            </Link>
          ))}
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <Link
              href="/user/bookmarks"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-outline"
            >
              <Bookmark size={16} /> My Saved Circulars
            </Link>
            <Link
              href="/user"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-secondary"
            >
              <User size={16} /> My Application Tracker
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
