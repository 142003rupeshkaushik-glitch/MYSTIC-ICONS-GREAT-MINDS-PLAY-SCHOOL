import type { ActivityKind } from "@/lib/constants";

const INK = "#171717";
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };
const hover = "transition-transform duration-500 ease-out";
const box = { transformBox: "fill-box" as const, transformOrigin: "center" };

export function ActivityArt({ kind, className }: { kind: ActivityKind; className?: string }) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true" focusable="false">
      {kind === "puzzles" && (
        <>
          <g className={`${hover} group-hover:-rotate-12 group-hover:-translate-x-1`} style={box}>
            <path d="M22 30h22a10 10 0 1120 0h22v22a10 10 0 110 20v22H22z" fill="#6AB0AF" {...S} />
          </g>
          <g className={`${hover} group-hover:rotate-12 group-hover:translate-x-2`} style={box}>
            <path d="M96 40h22a10 10 0 1120 0h0v54h-42V72a10 10 0 100-20z" fill="#FA699E" {...S} />
          </g>
        </>
      )}
      {kind === "blocks" && (
        <>
          <g className={`${hover} group-hover:-translate-y-3 group-hover:rotate-6`} style={box}>
            <rect x="62" y="16" width="36" height="34" rx="4" fill="#FFD27A" {...S} />
            <text x="80" y="41" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="20" fill={INK}>A</text>
          </g>
          <g className={`${hover} group-hover:-translate-x-1`} style={box}>
            <rect x="40" y="52" width="38" height="36" rx="4" fill="#6AB0AF" {...S} />
            <text x="59" y="78" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="20" fill="#fff" stroke={INK} strokeWidth="1" paintOrder="stroke">B</text>
          </g>
          <g className={`${hover} group-hover:translate-x-1`} style={box}>
            <rect x="82" y="52" width="38" height="36" rx="4" fill="#FA699E" {...S} />
            <text x="101" y="78" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="20" fill="#fff" stroke={INK} strokeWidth="1" paintOrder="stroke">C</text>
          </g>
          <path d="M24 100h112" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {kind === "roleplay" && (
        <>
          <g className={`${hover} group-hover:-translate-y-2 group-hover:-rotate-6`} style={box}>
            <path d="M44 56l8-30 18 18 10-24 10 24 18-18 8 30z" fill="#FFD27A" {...S} />
            <circle cx="52" cy="24" r="5" fill="#FA699E" {...S} strokeWidth={2.5} />
            <circle cx="80" cy="18" r="5" fill="#6AB0AF" {...S} strokeWidth={2.5} />
            <circle cx="108" cy="24" r="5" fill="#FA699E" {...S} strokeWidth={2.5} />
          </g>
          <rect x="44" y="56" width="72" height="12" rx="4" fill="#FA699E" {...S} />
          <circle cx="80" cy="92" r="20" fill="#FDD6E4" {...S} />
          <circle cx="73" cy="88" r="2.6" fill={INK} />
          <circle cx="87" cy="88" r="2.6" fill={INK} />
          <path d="M72 97q8 8 16 0" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>
      )}
      {kind === "creative" && (
        <>
          <path
            d="M80 18c32 0 56 20 56 44 0 14-12 18-22 16-8-2-14 4-10 12 4 10-6 16-24 16-30 0-52-20-52-44s22-44 52-44z"
            fill="#fff"
            {...S}
          />
          <circle cx="56" cy="44" r="8" fill="#FA699E" {...S} strokeWidth={2.5} />
          <circle cx="82" cy="36" r="8" fill="#FFD27A" {...S} strokeWidth={2.5} />
          <circle cx="106" cy="46" r="8" fill="#6AB0AF" {...S} strokeWidth={2.5} />
          <circle cx="52" cy="72" r="8" fill="#4ADD82" {...S} strokeWidth={2.5} />
          <g className={`${hover} group-hover:-rotate-[20deg]`} style={{ transformBox: "fill-box", transformOrigin: "100% 100%" }}>
            <path d="M126 6l-34 52" stroke={INK} strokeWidth="9" strokeLinecap="round" />
            <path d="M126 6l-34 52" stroke="#C98E64" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M92 58c-6 6-12 6-14 12 8 0 16-2 18-8z" fill="#FA699E" {...S} strokeWidth={2.5} />
          </g>
        </>
      )}
      {kind === "physical" && (
        <>
          <ellipse cx="80" cy="104" rx="34" ry="5" fill={INK} opacity="0.15" className={`${hover} group-hover:scale-x-75`} style={box} />
          <g className={`${hover} group-hover:-translate-y-5`} style={box}>
            <circle cx="80" cy="62" r="32" fill="#FA699E" {...S} />
            <path d="M48 62h64M80 30v64" stroke={INK} strokeWidth="2.5" />
            <path d="M58 38q22 24 0 48M102 38q-22 24 0 48" stroke={INK} strokeWidth="2.5" fill="none" />
          </g>
          <path d="M14 96q10-14 20 0t20 0" stroke="#6AB0AF" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M108 96q10-14 20 0t20 0" stroke="#6AB0AF" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
