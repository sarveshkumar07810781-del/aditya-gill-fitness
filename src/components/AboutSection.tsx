import React from 'react';
import { Award, ArrowUpRight } from 'lucide-react';
import {
  GOAL_GUIDES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  buildGeneralWhatsAppUrl,
} from '../data/catalog';
import { InstagramIcon, WhatsAppIcon } from './Icons';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#111111] border-y border-[#222222] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Founder Profile & Credibility */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFD700] mb-2">
              About The Founder
            </p>
            <h2
              className="font-display font-bold uppercase text-[#FFFFFF] leading-[1.06] tracking-tight"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Why Choose Aditya Gill Fitness
            </h2>

            <div className="mt-5 flex items-center gap-3 text-sm text-[#D4D4D4]">
              <Award
                className="w-5 h-5 text-[#FFD700] shrink-0"
                aria-hidden="true"
              />
              <span className="font-medium text-[#FFFFFF]">
                Aditya Gill — Championship Winner &amp; Fitness Athlete
              </span>
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#C4C4C4] leading-relaxed">
              Every tub we dispatch from Panipat, Dwarka Mor, and Sonipat is
              personally vetted for authenticity, freshness, and real training
              results. Instead of pushing random brands, you get direct athlete
              guidance tailored to your exact body goal — whether you are
              bulking, cutting, or building running stamina.
            </p>

            {/* Key Numbers Strip */}
            <div className="mt-8 grid grid-cols-3 gap-4 py-5 border-y border-[#262626]">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#FFD700] tabular-nums">
                  28K+
                </p>
                <p className="text-xs text-[#A3A3A3] mt-0.5">
                  Instagram Community
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tabular-nums">
                  3
                </p>
                <p className="text-xs text-[#A3A3A3] mt-0.5">
                  Haryana &amp; Delhi Outlets
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tabular-nums">
                  100%
                </p>
                <p className="text-xs text-[#A3A3A3] mt-0.5">
                  Genuine &amp; GST Billed
                </p>
              </div>
            </div>

            {/* Prominent Instagram CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#E63946] hover:bg-[#C92A37] text-[#FFFFFF] font-display text-sm sm:text-base font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
              >
                <InstagramIcon className="w-5 h-5" />
                <span>Follow {INSTAGRAM_HANDLE}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Direct Goal-Based Guidance */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#FFFFFF] tracking-wide">
                Direct Supplement Guidance By Goal
              </h3>
              <p className="mt-1.5 text-sm text-[#A3A3A3]">
                Not sure what to pick? Choose your goal below for a direct
                recommendation on WhatsApp.
              </p>
            </div>

            <div className="space-y-4">
              {GOAL_GUIDES.map((guide) => (
                <div
                  key={guide.id}
                  className="bg-[#181818] border border-[#2A2A2A] rounded-lg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                >
                  <div className="space-y-1.5 max-w-lg">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-wider text-[#A3A3A3]">
                      <span className="font-display text-sm font-bold text-[#FFD700] tabular-nums">
                        {guide.index}.
                      </span>
                      <span className="text-[#FFD700] font-semibold">
                        Recommended Stack
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{guide.recommended}</span>
                    </div>
                    <h4 className="font-display text-2xl font-semibold text-[#FFFFFF] tracking-wide">
                      {guide.title}
                    </h4>
                    <p className="text-sm text-[#C4C4C4] leading-relaxed">
                      {guide.summary}
                    </p>
                  </div>

                  <a
                    href={buildGeneralWhatsAppUrl(
                      `Hello Aditya Gill Fitness, I need supplement guidance for ${guide.query}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#222222] hover:bg-[#2C2C2C] text-[#FFFFFF] border border-[#383838] hover:border-[#25D366] font-display text-sm font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    <span>Ask For Plan</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
