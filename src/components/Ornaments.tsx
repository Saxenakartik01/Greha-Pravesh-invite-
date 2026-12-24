type P = { className?: string };

/* ---------- lotus ---------- */
export function Lotus({ className = "" }: P) {
  return (
    <svg viewBox="0 0 100 60" className={className} fill="currentColor" aria-hidden="true">
      <path d="M41 55C30 56 17 52 8 44 3 39 1 33 2 27c10 5 23 13 32 22 3 3 5 4 7 6z" />
      <path d="M59 55c11 1 24-3 33-11 5-5 7-11 6-17-10 5-23 13-32 22-3 3-5 4-7 6z" />
      <path d="M45 49C33 45 20 35 12 24 7 16 5 9 6 3c10 6 22 18 31 32 3 5 6 10 8 14z" />
      <path d="M55 49c12-4 25-14 33-25 5-8 7-15 6-21-10 6-22 18-31 32-3 5-6 10-8 14z" />
      <path d="M50 2c8 13 11 30 5 43-2 4-8 4-10 0-6-13-3-30 5-43z" />
    </svg>
  );
}

/* ---------- ornamental rule ---------- */
export function Flourish({ className = "" }: P) {
  return (
    <svg
      viewBox="0 0 140 18"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M70 3.4 75.6 9 70 14.6 64.4 9z" fill="currentColor" stroke="none" />
      <path d="M62.5 9H36" />
      <path d="M36 9c-5.2 0-9.4-2.6-11.4-6.2-1.6-2.9.5-5.7 3.4-4.9C30.4 1.7 33 4.9 33.4 9" />
      <path d="M77.5 9H104" />
      <path d="M104 9c5.2 0 9.4-2.6 11.4-6.2 1.6-2.9-.5-5.7-3.4-4.9C109.6 1.7 107 4.9 106.6 9" />
      <circle cx="27" cy="14.4" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="113" cy="14.4" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---------- ui icons ---------- */
export function IconSpeaker({ muted, className = "" }: P & { muted: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.5 9.2h3.3L12 5.1v13.8L6.8 14.8H3.5z" fill="currentColor" stroke="none" />
      {muted ? (
        <path d="M15.6 9.4 20.4 14.6M20.4 9.4 15.6 14.6" />
      ) : (
        <>
          <path d="M15.7 9.3a4.3 4.3 0 0 1 0 5.4" />
          <path d="M18.5 6.9a8.1 8.1 0 0 1 0 10.2" />
        </>
      )}
    </svg>
  );
}

export function IconMenu({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <path d="M4 7h16M4 12h16M4 17h16" />
      </g>
    </svg>
  );
}

export function IconCalendar({ className = "" }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.2" y="5" width="17.6" height="16" rx="2.6" />
      <path d="M3.2 10h17.6M8 3v4M16 3v4" />
    </svg>
  );
}

export function IconClock({ className = "" }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.2V12l3.2 2.2" />
    </svg>
  );
}

export function IconPin({ className = "" }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.2c-3.9 0-7 3.1-7 7 0 5.2 6.2 11.4 6.5 11.7.3.3.7.3 1 0 .3-.3 6.5-6.5 6.5-11.7 0-3.9-3.1-7-7-7zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z" />
    </svg>
  );
}

export function IconArrow({ className = "" }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 12h14M13 6.2 18.8 12 13 17.8" />
    </svg>
  );
}

export function IconHand({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M9.4 11.4V5.5a1.7 1.7 0 1 1 3.4 0v5.1h.6V4.2a1.7 1.7 0 1 1 3.4 0v6.4h.6V6.4a1.7 1.7 0 1 1 3.4 0v7.4c0 4.4-2.7 7.7-6.9 7.7h-1.4c-2.6 0-4.6-1.4-5.9-3.7l-2.7-4.9a1.8 1.8 0 0 1 3-2l2.5 3.4z" />
    </svg>
  );
}

/* ---------- page backdrop ---------- */
function Motif() {
  return (
    <g fill="none" stroke="#e3d2ae" strokeWidth="1.4" strokeLinecap="round">
      <path d="M64 16c11 14 13 31 0 45-13-14-11-31 0-45z" />
      <path d="M64 61c9 7 13 18 11 29-7-5-11-14-11-29z" />
      <path d="M64 61c-9 7-13 18-11 29 7-5 11-14 11-29z" />
      <path d="M46 46c-13 3-22 12-24 25 11-3 20-10 24-19" />
      <path d="M82 46c13 3 22 12 24 25-11-3-20-10-24-19" />
      <path d="M46 46c-8-6-13-15-13-25 9 5 16 13 19 23" />
      <path d="M82 46c8-6 13-15 13-25-9 5-16 13-19 23" />
      <path d="M8 8c9 4 14 11 14 20M120 8c-9 4-14 11-14 20M8 120c9-4 14-11 14-20M120 120c-9-4-14-11-14-20" />
      <circle cx="64" cy="104" r="6" />
      <path d="M64 92v-6M64 116v6" />
      <path d="M34 104c-6 4-9 9-9 15M94 104c6 4 9 9 9 15" />
    </g>
  );
}

export function DamaskBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full">
        <defs>
          <pattern id="dm-tile" width="128" height="128" patternUnits="userSpaceOnUse">
            <Motif />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dm-tile)" opacity="0.85" />
      </svg>

      <svg className="absolute -left-[150px] top-[34%] hidden h-[560px] w-[560px] opacity-70 md:block">
        <defs>
          <pattern id="dm-big-l" width="280" height="280" patternUnits="userSpaceOnUse">
            <Motif />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dm-big-l)" />
      </svg>

      <svg className="absolute -right-[150px] top-[52%] hidden h-[560px] w-[560px] opacity-70 md:block">
        <defs>
          <pattern id="dm-big-r" width="280" height="280" patternUnits="userSpaceOnUse">
            <Motif />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dm-big-r)" />
      </svg>
    </div>
  );
}
