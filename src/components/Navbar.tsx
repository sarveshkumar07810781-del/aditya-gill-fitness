import React, { useState, useEffect } from 'react';
import { Dumbbell, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Supplements', href: '#supplements' },
  { label: 'Combos', href: '#combos' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#2A2A2A]'
          : 'bg-[#0B0B0B] border-b border-[#1E1E1E]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-[#FFFFFF] font-display text-lg sm:text-xl font-bold tracking-wider uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] rounded-sm"
        >
          <Dumbbell className="w-5 h-5 text-[#FFD700] shrink-0" aria-hidden="true" />
          <span>ADITYA GILL FITNESS</span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D4D4D4]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#FFD700] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#supplements"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 bg-[#E63946] hover:bg-[#C92A37] text-[#FFFFFF] font-display text-sm font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#FFFFFF] hover:text-[#FFD700] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#121212] border-t border-[#2A2A2A] px-4 pt-2 pb-5"
        >
          <div className="flex flex-col divide-y divide-[#222222]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-medium text-[#E5E5E5] hover:text-[#FFD700] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#supplements"
            onClick={() => setMenuOpen(false)}
            className="mt-4 w-full inline-flex items-center justify-center py-3 px-5 bg-[#E63946] hover:bg-[#C92A37] text-[#FFFFFF] font-display text-base font-semibold uppercase tracking-wider rounded transition-colors"
          >
            Order Now
          </a>
        </nav>
      )}
    </header>
  );
}
