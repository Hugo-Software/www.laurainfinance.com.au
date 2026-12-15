'use client';

import { useState, useEffect, useRef } from 'react';
import { MobileNav } from './MobileNav';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home loans', href: '/#services' },
  { label: 'Calculators', href: '/#calculators' },
  { label: 'About Laura', href: '/#about' },
  { label: 'Testimonials', href: '/#reviews' },
  { label: 'News', href: '/#news' },
  { label: 'Contact', href: '/#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { threshold: 0, rootMargin: '0px' }
    );
    // Observe the top bar — when it scrolls out, make header sticky
    const topBar = document.querySelector('[data-topbar]');
    if (topBar) observer.observe(topBar);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div data-topbar className="h-0" />
      <header
        ref={headerRef}
        className={`bg-ground border-b border-line z-50 transition-shadow ${
          isSticky ? 'sticky top-0 shadow-sm' : ''
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-[18px]">
          <a href="/" className="flex items-baseline gap-2.5">
            <span className="font-serif text-[28px] leading-none tracking-[-0.01em]">
              Laura <span className="italic text-brass-text">in</span> Finance
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Main"
            className="hidden min-[900px]:flex flex-wrap gap-x-[26px] gap-y-2 text-[15px] font-medium"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-ink no-underline hover:text-brass-text"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="/#contact"
              className="hidden min-[900px]:inline-flex items-center rounded-full bg-ink px-[22px] py-[13px] text-[15px] font-semibold text-on-dark no-underline hover:bg-ink/90 min-h-[44px] box-border"
            >
              Book a free chat
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              className="inline-flex min-[900px]:hidden items-center justify-center w-11 h-11 rounded-lg"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} links={navLinks} />
      </header>
    </>
  );
}
