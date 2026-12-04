/**
 * Original, lightweight SVG decorations used throughout the site.
 * All are purely decorative (aria-hidden) and accept className for sizing.
 */
import type { CSSProperties } from "react";

type Props = { className?: string; style?: CSSProperties };

const INK = "#171717";

export function BrandMark({ className, style }: Props) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22" fill="#6AB0AF" stroke={INK} strokeWidth="2.5" />
      {/* butterfly wings */}
      <path d="M23 23c-3-9-14-10-13-2 0 4 5 7 13 4z" fill="#FA699E" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M25 23c3-9 14-10 13-2 0 4-5 7-13 4z" fill="#FA699E" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M23 26c-5 1-9 5-6 8 2 2 5 0 6-5z" fill="#FFF7EC" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M25 26c5 1 9 5 6 8-2 2-5 0-6-5z" fill="#FFF7EC" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="22.4" y="18" width="3.2" height="16" rx="1.6" fill={INK} />
      <path d="M23 18c-1-3-3-4-4-4M25 18c1-3 3-4 4-4" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Butterfly({
  className,
  style,
  wing = "#FA699E",
  inner = "#FFD27A",
}: Props & { wing?: string; inner?: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} style={style} aria-hidden="true" focusable="false">
      <g className="animate-flutter" style={{ transformOrigin: "32px 28px" }}>
        <path d="M30 26C26 12 8 4 5 14c-2 7 6 14 25 14z" fill={wing} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M34 26C38 12 56 4 59 14c2 7-6 14-25 14z" fill={wing} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M30 30c-9 0-18 7-14 13 3 4 10 1 14-9z" fill={inner} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M34 30c9 0 18 7 14 13-3 4-10 1-14-9z" fill={inner} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="16" cy="16" r="3" fill="#fff" opacity="0.8" />
        <circle cx="48" cy="16" r="3" fill="#fff" opacity="0.8" />
      </g>
      <rect x="30" y="17" width="4" height="26" rx="2" fill={INK} />
      <path d="M31 18c-2-6-5-8-8-9M33 18c2-6 5-8 8-9" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Cloud({ className, style, fill = "#fff" }: Props & { fill?: string }) {
  return (
    <svg viewBox="0 0 120 64" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M24 58h74c11 0 18-7 18-16s-8-16-18-15C96 14 85 6 72 8c-6-6-17-7-25 0-8-2-18 3-20 13C16 20 6 28 7 39c1 11 8 19 17 19z"
        fill={fill}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M30 44c4 3 9 3 13 0" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35" />
    </svg>
  );
}

export function Star({ className, style, fill = "#FFD27A" }: Props & { fill?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M20 3l4.8 10.4 11.2 1.3-8.3 7.6 2.3 11.2L20 27.8l-10 5.7 2.3-11.2L4 14.7l11.2-1.3z"
        fill={fill}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className, style, fill = "#FA699E" }: Props & { fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M12 1c1 6 4 10 11 11-7 1-10 5-11 11-1-6-4-10-11-11 7-1 10-5 11-11z" fill={fill} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function AlphabetBlock({
  className,
  style,
  letter = "A",
  face = "#6AB0AF",
  side = "#4E9493",
  top = "#9FD0CF",
}: Props & { letter?: string; face?: string; side?: string; top?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M8 18l10-10h40v40L48 58H8z" fill={side} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M8 18l10-10h40L48 18z" fill={top} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="8" y="18" width="40" height="40" rx="3" fill={face} stroke={INK} strokeWidth="2.5" />
      <text
        x="28"
        y="47"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontWeight="700"
        fontSize="28"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.5"
        paintOrder="stroke"
      >
        {letter}
      </text>
    </svg>
  );
}

export function Pencil({ className, style, body = "#FA699E" }: Props & { body?: string }) {
  return (
    <svg viewBox="0 0 120 28" className={className} style={style} aria-hidden="true" focusable="false">
      <rect x="18" y="5" width="82" height="18" rx="3" fill={body} stroke={INK} strokeWidth="2.5" />
      <path d="M18 5L3 14l15 9z" fill="#FFE3B3" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M3 14l6-3.6v7.2z" fill={INK} />
      <rect x="100" y="5" width="9" height="18" fill="#d9d9d9" stroke={INK} strokeWidth="2.5" />
      <rect x="109" y="5" width="9" height="18" rx="4" fill="#FDD6E4" stroke={INK} strokeWidth="2.5" />
      <path d="M20 11h78" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
    </svg>
  );
}

export function PaperPlane({ className, style }: Props) {
  return (
    <svg viewBox="0 0 80 60" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M4 30L76 4 58 54 38 40z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M76 4L38 40l-4 16 10-12" fill="#D3EAE9" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function Flower({ className, style, petal = "#FA699E" }: Props & { petal?: string }) {
  return (
    <svg viewBox="0 0 48 72" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M24 36v34" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 56c-8-10-18-6-18-6s4 10 18 6z" fill="#4ADD82" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse
          key={r}
          cx="24"
          cy="10"
          rx="7"
          ry="10"
          fill={petal}
          stroke={INK}
          strokeWidth="2.5"
          transform={`rotate(${r} 24 22)`}
        />
      ))}
      <circle cx="24" cy="22" r="6" fill="#FFD27A" stroke={INK} strokeWidth="2.5" />
    </svg>
  );
}

export function Leaf({ className, style, fill = "#4ADD82" }: Props & { fill?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M6 34C4 16 18 4 36 4c0 18-12 32-30 30z" fill={fill} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M6 34L26 14" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Rainbow({ className, style }: Props) {
  return (
    <svg viewBox="0 0 160 84" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M8 80a72 72 0 01144 0" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <path d="M8 80a72 72 0 01144 0" fill="none" stroke="#FA699E" strokeWidth="13" strokeLinecap="round" />
      <path d="M26 80a54 54 0 01108 0" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <path d="M26 80a54 54 0 01108 0" fill="none" stroke="#FFD27A" strokeWidth="13" strokeLinecap="round" />
      <path d="M44 80a36 36 0 0172 0" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <path d="M44 80a36 36 0 0172 0" fill="none" stroke="#6AB0AF" strokeWidth="13" strokeLinecap="round" />
    </svg>
  );
}

export function Squiggle({ className, style, stroke = "#6AB0AF" }: Props & { stroke?: string }) {
  return (
    <svg viewBox="0 0 120 24" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M3 12c10-12 20-12 28 0s18 12 28 0 18-12 28 0 18 12 30 0" fill="none" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Heart({ className, style, fill = "#FA699E" }: Props & { fill?: string }) {
  return (
    <svg viewBox="0 0 40 36" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M20 33S3 23 3 12C3 6 8 3 12 3c4 0 6 2 8 5 2-3 4-5 8-5 4 0 9 3 9 9 0 11-17 21-17 21z"
        fill={fill}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Wavy section divider. `fill` is the colour of the section *below*. */
export function Wave({ className, fill = "#FFF7EC", flip = false }: { className?: string; fill?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={className}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 40c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v40H0z" fill={fill} />
    </svg>
  );
}
