import React from 'react';

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

/**
 * Art-directed dark studio SVG composition for Pre-Workout & VO2 Max Booster
 * Matches the obsidian/charcoal photography lighting of the generated product catalog.
 */
export function PreWorkoutVisual() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Pre-Workout & VO2 Max Booster supplement canister illustration"
    >
      <defs>
        <radialGradient id="pw-bg" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#261416" />
          <stop offset="55%" stopColor="#141414" />
          <stop offset="100%" stopColor="#0D0D0D" />
        </radialGradient>
        <linearGradient id="pw-can" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0E0E0E" />
          <stop offset="22%" stopColor="#262626" />
          <stop offset="50%" stopColor="#171717" />
          <stop offset="85%" stopColor="#0D0D0D" />
          <stop offset="100%" stopColor="#3D1216" />
        </linearGradient>
        <linearGradient id="pw-red" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9B1D27" />
          <stop offset="35%" stopColor="#E63946" />
          <stop offset="70%" stopColor="#C12734" />
          <stop offset="100%" stopColor="#70121A" />
        </linearGradient>
        <linearGradient id="pw-lid" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#141414" />
          <stop offset="30%" stopColor="#2E2E2E" />
          <stop offset="80%" stopColor="#141414" />
          <stop offset="100%" stopColor="#2A2A2A" />
        </linearGradient>
        <linearGradient id="pw-slate" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#222222" />
          <stop offset="100%" stopColor="#0C0C0C" />
        </linearGradient>
        <radialGradient id="pw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E63946" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#E63946" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#pw-bg)" />
      <circle cx="245" cy="140" r="105" fill="url(#pw-glow)" />
      {/* Volcanic slate plinth */}
      <polygon points="35,232 365,232 385,290 15,290" fill="url(#pw-slate)" />
      <line x1="35" y1="232" x2="365" y2="232" stroke="#333333" strokeWidth="1.5" />
      {/* Soft shadow beneath canister */}
      <ellipse cx="195" cy="237" rx="80" ry="11" fill="#000000" opacity="0.68" />
      {/* Small chalk dust specks */}
      <g fill="#E5E5E5" opacity="0.35">
        <circle cx="115" cy="240" r="1.4" />
        <circle cx="128" cy="246" r="1" />
        <circle cx="272" cy="243" r="1.6" />
        <circle cx="288" cy="238" r="1.1" />
        <circle cx="262" cy="249" r="0.9" />
        <circle cx="105" cy="248" r="1.2" />
      </g>
      {/* Main Pre-Workout Canister */}
      <g>
        {/* Neck */}
        <rect x="148" y="96" width="94" height="14" rx="2" fill="#0A0A0A" />
        {/* Ribbed Lid */}
        <rect x="140" y="68" width="110" height="30" rx="5" fill="url(#pw-lid)" />
        <line x1="142" y1="74" x2="248" y2="74" stroke="#3E3E3E" strokeWidth="1" opacity="0.6" />
        <line x1="140" y1="95" x2="250" y2="95" stroke="#E63946" strokeWidth="1.5" opacity="0.7" />
        {/* Body */}
        <rect x="132" y="108" width="126" height="128" rx="14" fill="url(#pw-can)" />
        {/* Metallic crimson accent bands */}
        <rect x="132" y="128" width="126" height="6" fill="url(#pw-red)" />
        <rect x="132" y="210" width="126" height="3" fill="#FFD700" opacity="0.85" />
        {/* Rim highlight left */}
        <rect x="138" y="114" width="3" height="114" rx="1.5" fill="#FFFFFF" opacity="0.08" />
        {/* Minimal lightning/VO2 emblem */}
        <path
          d="M201 146 L186 173 L196 173 L191 196 L211 166 L199 166 Z"
          fill="#FFD700"
        />
        <text
          x="195"
          y="207"
          textAnchor="middle"
          fill="#D4D4D4"
          fontFamily="Oswald, sans-serif"
          fontSize="11"
          letterSpacing="2"
        >
          VO2 MAX
        </text>
      </g>
      {/* Measuring scoop beside tub */}
      <g transform="translate(262, 198)">
        <rect x="26" y="14" width="44" height="5" rx="2.5" fill="#2A2A2A" transform="rotate(-14 26 14)" />
        <rect x="0" y="10" width="32" height="28" rx="4" fill="#1C1C1C" stroke="#333333" strokeWidth="1" />
        <path d="M2,11 Q16,-3 30,11 Z" fill="#E63946" opacity="0.88" />
      </g>
    </svg>
  );
}

/**
 * Art-directed dark studio SVG composition for Fitness Essentials (Peanut Butter & Oats)
 * Matches the obsidian/charcoal photography lighting of the generated product catalog.
 */
export function EssentialsVisual() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Fitness Essentials Natural Peanut Butter and Rolled Oats pack illustration"
    >
      <defs>
        <radialGradient id="ess-bg" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#2A2212" />
          <stop offset="55%" stopColor="#151515" />
          <stop offset="100%" stopColor="#0D0D0D" />
        </radialGradient>
        <linearGradient id="ess-jar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4A2E14" />
          <stop offset="28%" stopColor="#8E5B28" />
          <stop offset="58%" stopColor="#6D441B" />
          <stop offset="100%" stopColor="#351E0A" />
        </linearGradient>
        <linearGradient id="ess-lid" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#161616" />
          <stop offset="30%" stopColor="#323232" />
          <stop offset="100%" stopColor="#121212" />
        </linearGradient>
        <linearGradient id="ess-pouch" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1B1B1B" />
          <stop offset="40%" stopColor="#2B2B2B" />
          <stop offset="100%" stopColor="#121212" />
        </linearGradient>
        <linearGradient id="ess-slate" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#242424" />
          <stop offset="100%" stopColor="#0D0D0D" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ess-bg)" />
      {/* Dark slate surface */}
      <polygon points="35,232 365,232 385,290 15,290" fill="url(#ess-slate)" />
      <line x1="35" y1="232" x2="365" y2="232" stroke="#363636" strokeWidth="1.5" />
      {/* Shadows */}
      <ellipse cx="148" cy="236" rx="58" ry="9" fill="#000000" opacity="0.65" />
      <ellipse cx="264" cy="235" rx="64" ry="9" fill="#000000" opacity="0.65" />
      {/* Rolled Oats Pouch (Rear Right) */}
      <g>
        <path
          d="M214,68 L314,68 L322,232 L206,232 Z"
          fill="url(#ess-pouch)"
          stroke="#353535"
          strokeWidth="1"
        />
        <line x1="212" y1="84" x2="316" y2="84" stroke="#FFD700" strokeWidth="2.5" opacity="0.9" />
        <rect x="224" y="114" width="80" height="72" rx="4" fill="#141414" />
        <text
          x="264"
          y="144"
          textAnchor="middle"
          fill="#FFD700"
          fontFamily="Oswald, sans-serif"
          fontSize="16"
          letterSpacing="1.5"
        >
          ROLLED
        </text>
        <text
          x="264"
          y="164"
          textAnchor="middle"
          fill="#F5F5F5"
          fontFamily="Oswald, sans-serif"
          fontSize="18"
          letterSpacing="2"
        >
          OATS
        </text>
        <text
          x="264"
          y="179"
          textAnchor="middle"
          fill="#A3A3A3"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="8"
          letterSpacing="1"
        >
          CLEAN CARBS
        </text>
      </g>
      {/* Natural Peanut Butter Jar (Front Left) */}
      <g>
        <rect x="108" y="102" width="80" height="22" rx="4" fill="url(#ess-lid)" />
        <rect x="108" y="120" width="80" height="2.5" fill="#FFD700" opacity="0.9" />
        <rect x="96" y="124" width="104" height="112" rx="14" fill="url(#ess-jar)" />
        {/* Dark minimal label wrap */}
        <rect x="96" y="146" width="104" height="62" fill="#141414" />
        <line x1="96" y1="146" x2="200" y2="146" stroke="#FFD700" strokeWidth="1.5" />
        <line x1="96" y1="208" x2="200" y2="208" stroke="#FFD700" strokeWidth="1.5" />
        <text
          x="148"
          y="172"
          textAnchor="middle"
          fill="#FFD700"
          fontFamily="Oswald, sans-serif"
          fontSize="13"
          letterSpacing="1.5"
        >
          PEANUT
        </text>
        <text
          x="148"
          y="189"
          textAnchor="middle"
          fill="#F5F5F5"
          fontFamily="Oswald, sans-serif"
          fontSize="15"
          letterSpacing="1.5"
        >
          BUTTER
        </text>
        <text
          x="148"
          y="201"
          textAnchor="middle"
          fill="#A3A3A3"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="7.5"
          letterSpacing="1"
        >
          HIGH PROTEIN
        </text>
        {/* Subtle glass highlight */}
        <rect x="105" y="130" width="3" height="96" rx="1.5" fill="#FFFFFF" opacity="0.16" />
      </g>
      {/* Small oat flakes on plinth */}
      <g fill="#C9A875" opacity="0.8">
        <ellipse cx="222" cy="242" rx="4" ry="2" transform="rotate(-12 222 242)" />
        <ellipse cx="232" cy="245" rx="3.5" ry="1.8" transform="rotate(20 232 245)" />
        <ellipse cx="242" cy="241" rx="4" ry="2" transform="rotate(-8 242 241)" />
        <ellipse cx="212" cy="247" rx="3" ry="1.7" transform="rotate(15 212 247)" />
      </g>
    </svg>
  );
}
