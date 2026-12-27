import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Truck, FileText, Users } from 'lucide-react';
import {
  HERO_IMAGE,
  TRUST_ITEMS,
  buildGeneralWhatsAppUrl,
} from '../data/catalog';
import { WhatsAppIcon } from './Icons';

const TRUST_ICONS = [ShieldCheck, Truck, FileText, Users];

export function Hero() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="home" className="relative bg-[#0B0B0B] overflow-hidden">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center">
        {/* Background Media Layer */}
        <div className="absolute inset-0">
          {!heroImgError ? (
            <img
              src={HERO_IMAGE}
              alt="Matte black protein and mass gainer tubs with dumbbells on dark basalt stone"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover object-center lg:object-right opacity-85"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1B1213] via-[#0B0B0B] to-[#1A1608]" />
          )}
          {/* Measured Contrast Scrim for WCAG AA readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/88 to-[#0B0B0B]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/50"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.14em] uppercase text-[#FFD700] mb-4">
              Haryana &amp; Delhi · Official Supplement Store
            </p>

            <h1
              className="font-display font-bold uppercase text-[#FFFFFF] leading-[1.04] tracking-tight"
              style={{
                fontSize: 'clamp(2.4rem, 5.2vw, 4.1rem)',
                textWrap: 'balance',
              }}
            >
              Fuel Your Gains With{' '}
              <span className="text-[#FFD700]">100% Genuine</span> Supplements
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#D4D4D4] leading-relaxed max-w-xl">
              Trusted by 28K+ Fitness Enthusiasts · Pan-India Fast Delivery ·
              Genuine Supplements with GST Bill.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#supplements"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#E63946] hover:bg-[#C92A37] text-[#FFFFFF] font-display text-base font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
              >
                <span>Explore Supplements</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href={buildGeneralWhatsAppUrl(
                  'Hello Aditya Gill Fitness, I would like to inquire about genuine supplements and current offers.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#181818] hover:bg-[#222222] text-[#FFFFFF] border border-[#333333] hover:border-[#25D366] font-display text-base font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Trust Strip */}
      <div className="border-y border-[#242424] bg-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#242424]">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = TRUST_ICONS[idx];
              return (
                <div
                  key={item.title}
                  className="py-5 px-2 lg:px-6 flex items-center gap-3.5 first:lg:pl-0 last:lg:pr-0"
                >
                  <Icon
                    className="w-5 h-5 text-[#FFD700] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#FFFFFF] leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#A3A3A3] mt-0.5 leading-snug">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
