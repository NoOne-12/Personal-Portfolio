import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Code2 } from 'lucide-react';
import styles from './Navbar.module.css';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, toggleTheme, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        {/* Brand Logo */}
        <a href="#hero" className={styles.logo} onClick={closeMobileMenu}>
          <Code2 size={26} style={{ color: 'var(--accent-primary)' }} />
          <span><span className="gradient-text">NG</span></span>
          <span className={styles.logoDot}></span>
        </a>

        {/* Desktop & Mobile Menu Links */}
        <nav>
          <div
            className={`${styles.mobileBackdrop} ${
              mobileMenuOpen ? styles.backdropOpen : ''
            }`}
            onClick={closeMobileMenu}
          />
          <ul
            className={`${styles.navMenu} ${
              mobileMenuOpen ? styles.menuOpen : ''
            }`}
          >
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`${styles.navLink} ${
                    activeSection === item.href.substring(1) ? styles.active : ''
                  }`}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Controls: Theme Toggle & Hamburger */}
        <div className={styles.rightControls}>
          <button
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label="Toggle light/dark theme"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            className={styles.mobileToggle}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
