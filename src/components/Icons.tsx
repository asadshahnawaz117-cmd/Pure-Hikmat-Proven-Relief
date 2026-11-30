import React from 'react';

export function KararLeafMark({ className = 'w-11 h-11', darkBg = false }: { className?: string; darkBg?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Top center green leaf */}
      <path
        d="M32 6C24 14 23 26 32 35C41 26 40 14 32 6Z"
        fill={darkBg ? '#3C8D40' : '#4E944F'}
        stroke={darkBg ? '#7BCB6E' : '#1E5B2A'}
        strokeWidth="1.5"
      />
      <path d="M32 10V33M32 17L27 13M32 22L37 18M32 27L27 23" stroke={darkBg ? '#C6EBC5' : '#D9F0D3'} strokeWidth="1.2" strokeLinecap="round" />

      {/* Left dark green leaf */}
      <path
        d="M10 21C10 34 18 44 30 47C29 34 22 24 10 21Z"
        fill={darkBg ? '#277746' : '#0B532D'}
        stroke={darkBg ? '#66B87A' : '#063B1E'}
        strokeWidth="1.5"
      />
      <path d="M14 26L28 45M18 31L23 28M21 36L16 37M24 40L28 36" stroke="#C5DEC7" strokeWidth="1.2" strokeLinecap="round" />

      {/* Right gold leaf */}
      <path
        d="M54 21C42 24 35 34 34 47C46 44 54 34 54 21Z"
        fill="#D6A928"
        stroke="#B38714"
        strokeWidth="1.5"
      />
      <path d="M50 26L36 45M46 31L41 28M43 36L48 37M40 40L36 36" stroke="#FFF4C2" strokeWidth="1.2" strokeLinecap="round" />

      {/* Base stem curve */}
      <path d="M27 50C30 52 34 52 37 50" stroke={darkBg ? '#E5C143' : '#064E2B'} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function GutCareIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 9V16C21 18.5 18 20 16 22C13 25 13 31 17 34C20.5 36.5 27 36 31 32C35 28 35.5 20.5 31.5 16.5C29.5 14.5 27 14 26 14V9"
        stroke="#064E2B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M19 25C20 27.5 23 29 26.5 28.5" stroke="#064E2B" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M21 34.5V39" stroke="#064E2B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function JointReliefIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M17 10L23 21L17 37" stroke="#064E2B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23 9L29 21L23 38" stroke="#064E2B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26" cy="21" r="3" stroke="#064E2B" strokeWidth="1.8" />
      <path d="M32 16L35 14M33 21H37M32 26L35 28" stroke="#064E2B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MensVitalityIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="20.5" cy="27.5" r="8.5" stroke="#064E2B" strokeWidth="2.2" />
      <circle cx="20.5" cy="27.5" r="5" stroke="#064E2B" strokeWidth="1.4" opacity="0.5" />
      <path d="M26.5 21.5L35 13M35 13H27.5M35 13V20.5" stroke="#064E2B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ImmunityShieldIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 9L12 14V23.5C12 31.2 17.1 38.1 24 40C30.9 38.1 36 31.2 36 23.5V14L24 9Z"
        stroke="#064E2B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M24 17C21 20 21 25 24 28C27 25 27 20 24 17Z" stroke="#064E2B" strokeWidth="1.8" />
      <path d="M24 28V32" stroke="#064E2B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function HerbalOilIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="20" y="9" width="8" height="4" rx="1" stroke="#064E2B" strokeWidth="1.8" />
      <path d="M21 13V17L16 21.5V36C16 37.1 16.9 38 18 38H30C31.1 38 32 37.1 32 36V21.5L27 17V13" stroke="#064E2B" strokeWidth="2" strokeLinejoin="round" />
      <rect x="19" y="25" width="10" height="8" rx="1" stroke="#064E2B" strokeWidth="1.5" />
      <circle cx="24" cy="29" r="1.5" fill="#064E2B" />
    </svg>
  );
}

export function SunburstBadge({ top, value, bottom }: { top: string; value: string; bottom: string }) {
  return (
    <div className="relative inline-flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 shrink-0 select-none">
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md" aria-hidden="true">
        <path
          d="M50 3 L58 10 L68 6 L73 15 L84 15 L85 26 L95 30 L91 40 L98 49 L91 58 L95 68 L85 72 L84 83 L73 83 L68 92 L58 88 L50 95 L42 88 L32 92 L27 83 L16 83 L15 72 L5 68 L9 58 L2 49 L9 40 L5 30 L15 26 L16 15 L27 15 L32 6 L42 10 Z"
          fill="#E5C143"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center text-[#0A2E1A] leading-none text-center">
        <span className="text-xs sm:text-sm font-bold tracking-tight">{top}</span>
        <span className="text-2xl sm:text-3xl font-extrabold tracking-tight my-0.5 tabular-nums">{value}</span>
        <span className="text-xs sm:text-sm font-bold tracking-tight">{bottom}</span>
      </div>
    </div>
  );
}
