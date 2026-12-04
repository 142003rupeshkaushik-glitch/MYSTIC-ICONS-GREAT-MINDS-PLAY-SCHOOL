/**
 * An original, friendly child character drawn with simple shapes.
 * Rendered inside a parent <svg>; origin is between the feet.
 */
const INK = "#171717";

export type KidProps = {
  x?: number;
  y?: number;
  scale?: number;
  skin?: string;
  hair?: string;
  shirt?: string;
  pants?: string;
  pose?: "stand" | "wave" | "cheer" | "sit";
  hairStyle?: "short" | "pigtails" | "bun" | "curly";
  flip?: boolean;
};

export function Kid({
  x = 0,
  y = 0,
  scale = 1,
  skin = "#E8B48A",
  hair = "#3B2A20",
  shirt = "#FA699E",
  pants = "#6AB0AF",
  pose = "stand",
  hairStyle = "short",
  flip = false,
}: KidProps) {
  const sitting = pose === "sit";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* legs */}
      {sitting ? (
        <>
          <path d="M-10 -22h26v10h-26z" fill={pants} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="18" cy="-14" r="5" fill="#fff" stroke={INK} strokeWidth="2.5" />
        </>
      ) : (
        <>
          <rect x="-11" y="-24" width="9" height="22" rx="4" fill={pants} stroke={INK} strokeWidth="2.5" />
          <rect x="2" y="-24" width="9" height="22" rx="4" fill={pants} stroke={INK} strokeWidth="2.5" />
          <ellipse cx="-7" cy="-1" rx="7" ry="4" fill={INK} />
          <ellipse cx="7" cy="-1" rx="7" ry="4" fill={INK} />
        </>
      )}
      {/* arms */}
      {pose === "wave" && (
        <>
          <Arm d="M-14 -48l-10 14" skin={skin} />
          <Arm d="M14 -48l12 -18" skin={skin} />
        </>
      )}
      {pose === "cheer" && (
        <>
          <Arm d="M-13 -48l-14 -18" skin={skin} />
          <Arm d="M13 -48l14 -18" skin={skin} />
        </>
      )}
      {(pose === "stand" || pose === "sit") && (
        <>
          <Arm d="M-14 -46l-6 16" skin={skin} />
          <Arm d="M14 -46l6 16" skin={skin} />
        </>
      )}
      {/* body */}
      <path
        d="M-15 -22c0-12 1-28 6-32h18c5 4 6 20 6 32z"
        fill={shirt}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M-5 -54c2 4 8 4 10 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* head */}
      {hairStyle === "pigtails" && (
        <>
          <circle cx="-17" cy="-74" r="7" fill={hair} stroke={INK} strokeWidth="2.5" />
          <circle cx="17" cy="-74" r="7" fill={hair} stroke={INK} strokeWidth="2.5" />
        </>
      )}
      {hairStyle === "bun" && <circle cx="0" cy="-92" r="7" fill={hair} stroke={INK} strokeWidth="2.5" />}
      <circle cx="0" cy="-70" r="15" fill={skin} stroke={INK} strokeWidth="2.5" />
      {hairStyle === "curly" ? (
        <path
          d="M-15 -72c-3-8 2-16 8-17 2-5 12-5 14 0 6 1 11 9 8 17-3-4-6-6-9-5-3-3-9-3-12 0-3-1-6 1-9 5z"
          fill={hair}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M-15 -71c0-10 6-15 15-15s15 5 15 15c-6-1-11-4-14-8-3 4-9 7-16 8z"
          fill={hair}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
      <circle cx="-5.5" cy="-68" r="1.9" fill={INK} />
      <circle cx="5.5" cy="-68" r="1.9" fill={INK} />
      <circle cx="-9" cy="-63" r="2.6" fill="#FA699E" opacity="0.55" />
      <circle cx="9" cy="-63" r="2.6" fill="#FA699E" opacity="0.55" />
      <path d="M-4 -62c2 3 6 3 8 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Arm({ d, skin }: { d: string; skin: string }) {
  return (
    <>
      <path d={d} stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d={d} stroke={skin} strokeWidth="5.5" strokeLinecap="round" />
    </>
  );
}

export const SKIN_TONES = ["#E8B48A", "#C98E64", "#F1C9A5", "#A86F4C", "#DDA57C"];
