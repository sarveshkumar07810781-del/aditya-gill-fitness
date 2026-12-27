import React, { useState } from 'react';
import { MapPin, Phone, CheckCircle2 } from 'lucide-react';
import {
  FITNESS_GOALS,
  OUTLETS,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  buildGeneralWhatsAppUrl,
  buildInquiryWhatsAppUrl,
} from '../data/catalog';
import { WhatsAppIcon } from './Icons';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState(FITNESS_GOALS[0]);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (!trimmedName) {
      setError('Please enter your name.');
      setSubmittedUrl(null);
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      setSubmittedUrl(null);
      return;
    }

    setError('');
    const waUrl = buildInquiryWhatsAppUrl({
      name: trimmedName,
      phone: phone.trim(),
      goal,
    });
    setSubmittedUrl(waUrl);

    // Open WhatsApp in a new tab using a programmatic anchor click (safe across sandboxed iframes)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#0B0B0B] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFD700] mb-2">
            Store Locations &amp; Direct Support
          </p>
          <h2
            className="font-display font-bold uppercase text-[#FFFFFF] leading-none tracking-tight"
            style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)' }}
          >
            Visit Our Outlets Or Message Us
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A3A3A3]">
            Walk in for authentic supplements across Haryana &amp; Delhi, or
            send your fitness goal below for fast Pan-India delivery quotes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Store Outlets & Direct Line */}
          <div className="lg:col-span-6 space-y-6">
            <div className="divide-y divide-[#242424] border border-[#2A2A2A] rounded-lg bg-[#181818]">
              {OUTLETS.map((outlet) => (
                <div
                  key={outlet.city}
                  className="p-5 sm:p-6 flex items-start gap-4"
                >
                  <MapPin
                    className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#FFFFFF] tracking-wide">
                      {outlet.city}
                    </h3>
                    <p className="text-sm font-medium text-[#E5E5E5] mt-0.5">
                      {outlet.address}
                    </p>
                    <p className="text-xs text-[#A3A3A3] mt-1">
                      {outlet.note} · {outlet.hours}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Phone & WhatsApp Block */}
            <div className="bg-[#181818] border border-[#2A2A2A] rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#FFD700]">
                  Phone &amp; WhatsApp Order Desk
                </p>
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="mt-1.5 inline-flex items-center gap-2 font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] hover:text-[#FFD700] transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#E63946]" aria-hidden="true" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </div>

              <a
                href={buildGeneralWhatsAppUrl(
                  'Hello Aditya Gill Fitness, I would like to place an order or check stock.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#1EBE5A] text-[#0B0B0B] font-display text-sm font-bold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>WhatsApp Now</span>
              </a>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-6 bg-[#181818] border border-[#2A2A2A] rounded-lg p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold uppercase text-[#FFFFFF] tracking-wide">
              Quick Inquiry Form
            </h3>
            <p className="mt-1.5 text-sm text-[#A3A3A3]">
              Share your name, phone, and goal to start a personalized WhatsApp
              consultation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D4] mb-2"
                >
                  Full Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-[#0F0F0F] border border-[#333333] focus:border-[#FFD700] rounded text-sm text-[#FFFFFF] placeholder:text-[#737373] outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D4] mb-2"
                >
                  Phone Number
                </label>
                <input
                  id="inquiry-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-4 py-3 bg-[#0F0F0F] border border-[#333333] focus:border-[#FFD700] rounded text-sm text-[#FFFFFF] placeholder:text-[#737373] outline-none transition-colors tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-goal"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D4] mb-2"
                >
                  Fitness Goal
                </label>
                <select
                  id="inquiry-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0F0F0F] border border-[#333333] focus:border-[#FFD700] rounded text-sm text-[#FFFFFF] outline-none transition-colors cursor-pointer"
                >
                  {FITNESS_GOALS.map((g) => (
                    <option key={g} value={g} className="bg-[#181818] text-[#FFFFFF]">
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p role="alert" className="text-sm text-[#E63946] font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#E63946] hover:bg-[#C92A37] text-[#FFFFFF] font-display text-base font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Send Inquiry on WhatsApp</span>
              </button>

              {submittedUrl && (
                <div
                  role="status"
                  className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D4D4D4]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[#25D366] font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Inquiry prepared for WhatsApp.
                  </span>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#FFD700] hover:text-[#FFFFFF] transition-colors"
                  >
                    Open WhatsApp link directly
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
