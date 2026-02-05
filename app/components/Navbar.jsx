'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    {
      name: 'Treatments',
      href: '/treatments',
      dropdown: [
        { name: 'Panchakarma', href: '/treatments#panchakarma' },
        { name: 'Rejuvenation Therapy', href: '/treatments#rejuvenation' },
        { name: 'Stress Management', href: '/treatments#stress' },
        { name: 'Pain Management', href: '/treatments#pain' },
        { name: 'Women\'s Health', href: '/treatments#womens-health' },
      ]
    },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          <Image
            src="/logo-new.png"
            alt="Swasthi Ayurveda"
            width={50}
            height={50}
            className={styles.logoImage}
          />
          <div className={styles.logoText}>
            <span className={styles.logoName}>Swasthi Ayurveda</span>
          </div>
        </Link>

        <ul className={styles.navLinks}>
          {navLinks.map((link) => (
            <li
              key={link.name}
              className={styles.navItem}
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link href={link.href} className={styles.navLink}>
                {link.name}
                {link.dropdown && (
                  <svg className={styles.dropdownIcon} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                )}
              </Link>
              {link.dropdown && activeDropdown === link.name && (
                <ul className={styles.dropdown}>
                  {link.dropdown.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className={styles.dropdownLink}>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className={styles.navActions}>
          <Link href="/contact#booking" className={styles.ctaButton}>
            Book Consultation
          </Link>
        </div>

        <button
          className={styles.mobileMenuBtn}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.hamburger} ${isMobileMenuOpen ? styles.active : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.open : ''}`}>
        <ul className={styles.mobileNavLinks}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={styles.mobileNavLink}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
              {link.dropdown && (
                <ul className={styles.mobileDropdown}>
                  {link.dropdown.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={styles.mobileDropdownLink}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Link
          href="/contact#booking"
          className={styles.mobileCta}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          Book Consultation
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
