/** Bespoke inline imperial-red-panda motifs: crown seal, cloud corners, paw mark, and brocade divider. */

export function RedPandaCrownSeal({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      {/* Outer auspicious double ring */}
      <circle cx="60" cy="64" r="46" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" />
      <circle
        cx="60"
        cy="64"
        r="40"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3.5"
        strokeOpacity="0.55"
      />
      {/* Birthday crown resting gently above the ring */}
      <path
        d="M40 27L46 13L55 21L60 10L65 21L74 13L80 27C74 29 67 30 60 30C53 30 46 29 40 27Z"
        fill="currentColor"
        fillOpacity="0.92"
      />
      <circle cx="46" cy="11.5" r="2" fill="#fff5d6" />
      <circle cx="60" cy="8.5" r="2.3" fill="#fff5d6" />
      <circle cx="74" cy="11.5" r="2" fill="#fff5d6" />
      {/* Subtle red-panda ear arcs flanking the crown */}
      <path
        d="M27 39C25 29 33 25 40 31M93 39C95 29 87 25 80 31"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />
      {/* Inner vermilion medallion backing */}
      <circle cx="60" cy="64" r="33" fill="#8b1e24" fillOpacity="0.92" stroke="currentColor" strokeWidth="1.3" />
      {/* Traditional 发 (發) character */}
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fill="#fae2a4"
        fontFamily="'Noto Serif SC', 'Songti SC', serif"
        fontSize="36"
        fontWeight="700"
      >
        發
      </text>
      {/* Tiny cloud curls at left & right of ring */}
      <path
        d="M9 64c2-4 6-4 7 0s-2 6-5 4M111 64c-2-4-6-4-7 0s2 6 5 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

export function CornerFret({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M2 34V2H34M2 12H12V2M12 12H20V6H6V20H12V12Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function AuspiciousCloud({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 42" fill="none" aria-hidden="true">
      <path
        d="M14 29C4 29 4 17 14 17C20 17 22 23 16 24M14 29H96C112 29 112 16 102 16C94 16 94 23 101 23"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M28 29C19 20 28 8 39 14C44 3 66 3 71 15C82 10 92 20 84 29"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M47 18C50 11 62 11 65 18"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

export function PawMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 38" fill="none" aria-hidden="true">
      <path
        d="M20 18.5c-4.8 0-5.4 4.5-8.4 7.7-2.6 2.8-.6 7.3 3.4 6.1 2.2-.7 3.5-1.3 5-1.3s2.8.6 5 1.3c4 1.2 6-3.3 3.4-6.1-3-3.2-3.6-7.7-8.4-7.7Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <ellipse cx="9.8" cy="16.5" rx="3.1" ry="4.6" transform="rotate(-22 9.8 16.5)" fill="currentColor" />
      <ellipse cx="16.1" cy="10.8" rx="3.1" ry="4.7" transform="rotate(-7 16.1 10.8)" fill="currentColor" />
      <ellipse cx="23.9" cy="10.8" rx="3.1" ry="4.7" transform="rotate(7 23.9 10.8)" fill="currentColor" />
      <ellipse cx="30.2" cy="16.5" rx="3.1" ry="4.6" transform="rotate(22 30.2 16.5)" fill="currentColor" />
    </svg>
  );
}

export function CrownMini({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 22" fill="none" aria-hidden="true">
      <path
        d="M4 18L7 6L13 12L16 3L19 12L25 6L28 18H4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path d="M5 20.5H27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BrocadeDivider({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <span className="brocade-line" />
      <PawMark className="brocade-paw" />
      <span className="brocade-line" />
    </div>
  );
}
