import React from 'react';
import { Star, Quote } from 'lucide-react';

interface CustomerReview {
  id: string;
  name: string;
  city: string;
  role: string;
  product: string;
  result: string;
  quote: string;
}

const REVIEWS: CustomerReview[] = [
  {
    id: 'review-panipat',
    name: 'Rohit Hooda',
    city: 'Panipat, Haryana',
    role: 'Strength Athlete',
    product: 'Mega Mass Gainer Combo',
    result: '+6 kg lean mass in 10 weeks',
    quote:
      'Picked up the Mega Mass Gainer Combo from the Ram Lal Chowk store with a proper GST bill. Every batch seal verified cleanly, mixability is smooth, and Aditya guided my exact daily scoop timing for healthy weight gain.',
  },
  {
    id: 'review-delhi',
    name: 'Ankit Sharma',
    city: 'Dwarka Mor, Delhi',
    role: 'Competitive Gym Regular',
    product: 'Raw Whey & Iso Protein (2 KG)',
    result: 'Faster recovery during cutting',
    quote:
      'Hard to trust random online sellers with fake stock, so getting lab-tested Raw Whey right from the Dwarka Mor outlet was a game changer. Fast same-day pickup, transparent pricing, and 100% genuine GST invoice.',
  },
  {
    id: 'review-sonipat',
    name: 'Vikram Dahiya',
    city: 'Sonipat, Haryana',
    role: 'Endurance Runner',
    product: 'Stamina & Performance Booster Pack',
    result: 'Stronger 10K pacing & endurance',
    quote:
      'Ordered the Stamina Pack and Pre-Workout VO2 Max Booster over WhatsApp. Dispatch reached Sonipat quickly with proper packaging and GST bill. Noticeable jump in workout focus and final-lap energy without jitters.',
  },
];

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 bg-[#0E0E0E] border-b border-[#222222] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFD700] mb-2">
              Real Results · Panipat, Delhi &amp; Sonipat
            </p>
            <h2
              className="font-display font-bold uppercase text-[#FFFFFF] leading-none tracking-tight"
              style={{
                fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Verified Athlete &amp; Customer Reviews
            </h2>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#D4D4D4]">
            <div className="flex items-center gap-0.5 text-[#FFD700]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-[#FFD700] text-[#FFD700]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="font-semibold text-[#FFFFFF] tabular-nums">5.0</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#A3A3A3]">Verified GST Buyers</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col h-full bg-[#181818] border border-[#2A2A2A] rounded-lg p-3.5 sm:p-6 lg:p-7"
            >
              {/* Stars & Quote Mark */}
              <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-4">
                <div
                  className="flex items-center gap-0.5 sm:gap-1"
                  aria-label="5 out of 5 star rating"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 sm:w-4 sm:h-4 fill-[#FFD700] text-[#FFD700]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <Quote
                  className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD700]/45 shrink-0"
                  aria-hidden="true"
                />
              </div>

              {/* Outcome & Product Line */}
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#FFD700] mb-2 sm:mb-3 leading-snug">
                {review.result}
              </p>

              {/* Testimonial Copy */}
              <blockquote className="text-xs sm:text-sm text-[#D4D4D4] leading-relaxed flex-1">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[#262626]">
                <p className="font-display text-sm sm:text-lg font-semibold text-[#FFFFFF] tracking-wide leading-tight">
                  {review.name}
                </p>
                <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-[#A3A3A3]">
                  {review.role} · {review.city}
                </p>
                <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-[#888888]">
                  Order: {review.product}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
