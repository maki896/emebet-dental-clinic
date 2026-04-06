'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/testimonials', label: 'Reviews' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  }, [pathname]);

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-container">
          <Link href="/" className="nav-logo">
            <div className="nav-logo-icon"><i className="fas fa-tooth"></i></div>
            <div className="nav-logo-text">
              <div className="clinic-name">Emebet Dental Clinic</div>
              <div className="clinic-tagline">Your Smile, Our Priority</div>
            </div>
          </Link>

          <div className="nav-links">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className={isActive(href) ? 'active' : ''}>
                {label}
              </Link>
            ))}
          </div>

          <Link href="/appointment" className="btn btn-primary btn-sm nav-cta">
            <i className="fas fa-calendar-check"></i> Book Now
          </Link>

          <div
            className={`hamburger${menuOpen ? ' active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span><span></span><span></span>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {navLinks.map(({ href, label }) => (
          <Link key={href} href={href} className={isActive(href) ? 'active' : ''}>
            {label}
          </Link>
        ))}
        <Link href="/appointment" className="btn btn-primary mt-2" onClick={toggleMenu}>
          <i className="fas fa-calendar-check"></i> Book Appointment
        </Link>
      </div>
    </>
  );
}
