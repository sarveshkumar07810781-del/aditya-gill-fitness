import React from 'react';
import { Dumbbell } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  buildGeneralWhatsAppUrl,
} from '../data/catalog';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Supplements', href: '#supplements' },
  { label: 'Combos', href: '#combos' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <>
      <footer className="bg-[#080808] border-t border-[#222222] pt-12 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#1E1E1E]">
            {/* Brand */}
            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-2.5 text-[#FFFFFF] font-display text-xl font-bold tracking-wider uppercase"
              >
                <Dumbbell
                  className="w-5 h-5 text-[#FFD700] shrink-0"
                  aria-hidden="true"
                />
                <span>ADITYA GILL FITNESS</span>
              </a>
              <p className="mt-2 text-xs text-[#A3A3A3]">
                Panipat (Ram Lal Chowk) · Delhi (Dwarka Mor) · Sonipat ·{' '}
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="hover:text-[#FFD700] transition-colors tabular-nums"
                >
                  {PHONE_DISPLAY}
                </a>
              </p>
            </div>

            {/* Quick Links */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A3A3A3]"
            >
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Social */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Aditya Gill Fitness on Instagram (${INSTAGRAM_HANDLE})`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#D4D4D4] hover:text-[#FFD700] transition-colors whitespace-nowrap"
            >
              <InstagramIcon className="w-5 h-5" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#888888]">
            <p>© 2026 Aditya Gill Fitness. All rights reserved.</p>
            <p>100% Genuine Supplements · Pan-India Delivery · GST Bill Available</p>
          </div>

          <p className="mt-4 text-center text-xs text-[#737373] tracking-wide">
            design by Prince kumar
          </p>
        </div>
      </footer>

      {/* Fixed Floating WhatsApp Action Button */}
      <a
        href={buildGeneralWhatsAppUrl(
          'Hello Aditya Gill Fitness, I have a question about supplements.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Aditya Gill Fitness on WhatsApp (+91 9671333663)"
        className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-[#0B0B0B] shadow-lg shadow-black/50 flex items-center justify-center transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>
    </>
  );
}
