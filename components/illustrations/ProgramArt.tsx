import type { ProgramId } from "@/lib/constants";

const INK = "#171717";
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };

export function ProgramArt({ id, className }: { id: ProgramId; className?: string }) {
  return (
    <svg viewBox="0 0 220 150" className={className} aria-hidden="true" focusable="false">
      {id === "playschool" && (
        <g>
          {/* open book */}
          <path d="M30 120c25-10 50-10 75 0V50c-25-10-50-10-75 0z" fill="#fff" {...S} />
          <path d="M105 120c25-10 50-10 75 0V50c-25-10-50-10-75 0z" fill="#fff" {...S} />
          <path d="M44 66c15-5 30-5 45 0M44 82c15-5 30-5 45 0M120 66c15-5 30-5 45 0" stroke={INK} strokeWidth="2" opacity="0.4" strokeLinecap="round" />
          <text x="142" y="102" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="22" fill="#2b6968">123</text>
          {/* blocks */}
          <g className="origin-center transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-6" style={{ transformBox: "fill-box" }}>
            <rect x="160" y="18" width="34" height="34" rx="4" fill="#FA699E" {...S} />
            <text x="177" y="43" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="20" fill="#fff" stroke={INK} strokeWidth="1" paintOrder="stroke">A</text>
          </g>
          <rect x="20" y="18" width="30" height="30" rx="4" fill="#FFD27A" {...S} transform="rotate(-10 35 33)" />
          <circle cx="110" cy="26" r="9" fill="#4ADD82" {...S} />
        </g>
      )}
      {id === "daycare" && (
        <g>
          <path d="M40 72l70-50 70 50" fill="none" {...S} strokeLinecap="round" />
          <path d="M54 64v64h112V64" fill="#fff" {...S} />
          <path d="M46 74l64-44 64 44z" fill="#FA699E" {...S} />
          <path
            d="M110 118s-24-14-24-30c0-8 6-12 12-12 5 0 9 3 12 8 3-5 7-8 12-8 6 0 12 4 12 12 0 16-24 30-24 30z"
            fill="#FDD6E4"
            {...S}
            className="origin-center transition-transform duration-500 group-hover:scale-110"
            style={{ transformBox: "fill-box" }}
          />
          <path d="M176 36a16 16 0 1020 18 13 13 0 01-20-18z" fill="#FFD27A" {...S} />
          <circle cx="30" cy="40" r="4" fill="#6AB0AF" />
          <circle cx="196" cy="100" r="4" fill="#6AB0AF" />
        </g>
      )}
      {id === "summercamp" && (
        <g>
          <g className="origin-center transition-transform duration-700 group-hover:rotate-45" style={{ transformBox: "fill-box" }}>
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d="M58 14v-10" stroke={INK} strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 45} 58 42)`} />
            ))}
            <circle cx="58" cy="42" r="20" fill="#FFD27A" {...S} />
          </g>
          <path d="M100 130l50-86 50 86z" fill="#6AB0AF" {...S} />
          <path d="M150 44v86M150 130l-16-34h32z" fill="#FFF6E6" {...S} />
          <path d="M150 44l3-16 16 6-16 6" fill="#FA699E" {...S} strokeWidth={2.5} />
          <path d="M14 130h196" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <circle cx="62" cy="114" r="15" fill="#FA699E" {...S} />
          <path d="M47 114h30M62 99v30" stroke={INK} strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}
