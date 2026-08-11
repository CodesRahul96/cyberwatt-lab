'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/#modules', label: 'Modules' },
    { href: '/pages/electricity-basics', label: 'Basics' },
    { href: '/pages/ohm-law', label: "Ohm's Law" },
    { href: '/pages/series-parallel', label: 'Series–Parallel' },
    { href: '/pages/power-energy', label: 'Power & Energy' },
    { href: '/pages/home-electricity', label: 'Home Wiring' },
    { href: '/pages/safety-multimeter', label: 'Safety' },
  ];

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="Cyberwatt Home">
          <div className="brand-logo-wrapper">
            <img src="/assets/logo-cyberwatt.png" alt="Cyberwatt Logo" width="36" height="36" />
          </div>
          <div className="brand-text-wrapper">
            <span className="brand-title">Cyberwatt</span>
            <span className="brand-badge">Physics Lab</span>
          </div>
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24">
            {isOpen ? (
              <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>

        <nav className={`site-nav ${isOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? 'active-link' : ''}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
