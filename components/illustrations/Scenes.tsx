/**
 * Illustrated placeholder scenes for the campus and celebrations galleries.
 * These are illustrations, not photographs — replace them with real school
 * photos by setting `photo` on the matching item in lib/constants.ts.
 */
import type { SceneKind } from "@/lib/constants";
import { Kid, SKIN_TONES } from "./Kid";

const INK = "#171717";
const S = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" as const };

function Wall({ color, floor = "#FBE2B6" }: { color: string; floor?: string }) {
  return (
    <>
      <rect width="400" height="300" fill={color} />
      <rect y="220" width="400" height="80" fill={floor} />
      <path d="M0 220h400" stroke={INK} strokeWidth="2.5" />
    </>
  );
}

function Bunting({ y = 26, colors = ["#FA699E", "#6AB0AF", "#FFD27A", "#4ADD82"] }: { y?: number; colors?: string[] }) {
  const flags = Array.from({ length: 9 }, (_, i) => i);
  return (
    <g>
      <path d={`M0 ${y}q200 30 400 0`} fill="none" stroke={INK} strokeWidth="2" />
      {flags.map((i) => {
        const x = 20 + i * 42;
        const yy = y + Math.sin((i / 8) * Math.PI) * 14;
        return (
          <path key={i} d={`M${x - 11} ${yy}h22l-11 22z`} fill={colors[i % colors.length]} {...S} strokeWidth={2} />
        );
      })}
    </g>
  );
}

function Window({ x, y, w = 90, h = 80 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#D3EAE9" {...S} />
      <circle cx={x + w - 22} cy={y + 22} r="10" fill="#FFD27A" {...S} strokeWidth={2} />
      <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} stroke={INK} strokeWidth="2.5" />
    </g>
  );
}

function Blocks({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="-26" width="26" height="26" rx="3" fill="#6AB0AF" {...S} />
      <rect x="28" y="-26" width="26" height="26" rx="3" fill="#FA699E" {...S} />
      <rect x="14" y="-52" width="26" height="26" rx="3" fill="#FFD27A" {...S} />
      <text x="27" y="-33" textAnchor="middle" fontWeight="700" fontSize="16" fill={INK} fontFamily="var(--font-display)">A</text>
      <text x="13" y="-7" textAnchor="middle" fontWeight="700" fontSize="16" fill="#fff" fontFamily="var(--font-display)">B</text>
      <text x="41" y="-7" textAnchor="middle" fontWeight="700" fontSize="16" fill="#fff" fontFamily="var(--font-display)">C</text>
    </g>
  );
}

function Table({ x, y, w = 150, color = "#6AB0AF" }: { x: number; y: number; w?: number; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="14" rx="6" fill={color} {...S} />
      <rect x={x + 12} y={y + 14} width="9" height="36" fill="#fff" {...S} />
      <rect x={x + w - 21} y={y + 14} width="9" height="36" fill="#fff" {...S} />
    </g>
  );
}

function Shelf({ x, y }: { x: number; y: number }) {
  const books = ["#FA699E", "#6AB0AF", "#FFD27A", "#4ADD82", "#FDD6E4", "#9FD0CF"];
  return (
    <g>
      <rect x={x} y={y} width="110" height="120" rx="8" fill="#fff" {...S} />
      <path d={`M${x} ${y + 40}h110M${x} ${y + 80}h110`} stroke={INK} strokeWidth="2.5" />
      {books.map((c, i) => (
        <rect key={i} x={x + 8 + i * 16} y={y + 10 + (i % 2) * 4} width="12" height={26 - (i % 2) * 4} rx="2" fill={c} {...S} strokeWidth={2} />
      ))}
      {books.slice(0, 4).map((c, i) => (
        <rect key={`b${i}`} x={x + 10 + i * 18} y={y + 52} width="14" height="24" rx="2" fill={c} {...S} strokeWidth={2} />
      ))}
      <circle cx={x + 90} cy={y + 100} r="10" fill="#FA699E" {...S} strokeWidth={2} />
      <rect x={x + 12} y={y + 92} width="22" height="18" rx="3" fill="#6AB0AF" {...S} strokeWidth={2} />
    </g>
  );
}

function Rug({ cx, cy, rx = 120, ry = 22, color = "#FDD6E4" }: { cx: number; cy: number; rx?: number; ry?: number; color?: string }) {
  return (
    <>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} {...S} />
      <ellipse cx={cx} cy={cy} rx={rx - 18} ry={ry - 7} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="6 6" opacity="0.5" />
    </>
  );
}

function Easel({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x + 10} ${y + 120}l20-120 20 120M${x + 30} ${y}v120`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <rect x={x - 6} y={y + 6} width="72" height="66" rx="6" fill="#fff" {...S} />
      <path d={`M${x + 4} ${y + 60}q16-30 30-10t26-20`} fill="none" stroke="#FA699E" strokeWidth="5" strokeLinecap="round" />
      <circle cx={x + 46} cy={y + 24} r="9" fill="#FFD27A" {...S} strokeWidth={2} />
      <path d={`M${x + 6} ${y + 40}q10-14 22-4`} fill="none" stroke="#6AB0AF" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-7" y="-50" width="14" height="50" fill="#C98E64" {...S} />
      <circle cx="0" cy="-70" r="34" fill="#4ADD82" {...S} />
      <circle cx="-14" cy="-78" r="5" fill="#FA699E" {...S} strokeWidth={1.8} />
      <circle cx="12" cy="-62" r="5" fill="#FA699E" {...S} strokeWidth={1.8} />
    </g>
  );
}

function Balloon({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <path d={`M${x} ${y + 26}q-6 20 4 40`} fill="none" stroke={INK} strokeWidth="1.8" />
      <ellipse cx={x} cy={y} rx="16" ry="20" fill={color} {...S} />
      <path d={`M${x - 3} ${y + 20}l3 6 3-6z`} fill={color} {...S} strokeWidth={1.8} />
      <ellipse cx={x - 6} cy={y - 7} rx="4" ry="6" fill="#fff" opacity="0.6" />
    </g>
  );
}

function Sun({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M${x} ${y - r - 6}v-10`}
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${i * 45} ${x} ${y})`}
        />
      ))}
      <circle cx={x} cy={y} r={r} fill="#FFD27A" {...S} />
      <path d={`M${x - 8} ${y + 4}q8 8 16 0`} stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx={x - 7} cy={y - 5} r="2" fill={INK} />
      <circle cx={x + 7} cy={y - 5} r="2" fill={INK} />
    </g>
  );
}

function SceneBody({ kind }: { kind: SceneKind }) {
  switch (kind) {
    case "classroom":
      return (
        <>
          <Wall color="#D3EAE9" />
          <Bunting />
          <Window x={36} y={64} />
          <rect x="160" y="60" width="140" height="90" rx="10" fill="#2b6968" {...S} />
          <text x="230" y="115" textAnchor="middle" fill="#fff" fontFamily="var(--font-display)" fontWeight="600" fontSize="30">ABC</text>
          <rect x="160" y="150" width="140" height="8" rx="3" fill="#fff" {...S} strokeWidth={2} />
          <Table x={150} y={200} w={170} color="#FA699E" />
          <Kid x={190} y={258} scale={0.75} pose="stand" shirt="#FFD27A" skin={SKIN_TONES[0]} hairStyle="pigtails" />
          <Kid x={280} y={258} scale={0.75} pose="wave" shirt="#6AB0AF" pants="#FA699E" skin={SKIN_TONES[1]} />
          <Blocks x={48} y={260} />
        </>
      );
    case "playarea":
      return (
        <>
          <rect width="400" height="300" fill="#D3EAE9" />
          <Sun x={340} y={56} />
          <path d="M0 230q100-30 200 0t200 0v70H0z" fill="#4ADD82" {...S} />
          {/* slide */}
          <rect x="60" y="100" width="10" height="140" fill="#fff" {...S} />
          <rect x="110" y="100" width="10" height="140" fill="#fff" {...S} />
          <path d="M60 110h60M60 140h60M60 170h60M60 200h60" stroke={INK} strokeWidth="3" />
          <rect x="54" y="92" width="72" height="14" rx="6" fill="#FA699E" {...S} />
          <path d="M120 100c40 0 70 60 140 130h-22C176 172 150 124 120 120z" fill="#FFD27A" {...S} />
          <Kid x={250} y={240} scale={0.8} pose="cheer" shirt="#FA699E" skin={SKIN_TONES[2]} hairStyle="curly" />
          <Kid x={330} y={248} scale={0.7} pose="wave" shirt="#6AB0AF" skin={SKIN_TONES[3]} hairStyle="bun" hair="#171717" />
          <circle cx="180" cy="262" r="14" fill="#FA699E" {...S} />
          <path d="M166 262h28M180 248v28" stroke={INK} strokeWidth="2" />
        </>
      );
    case "artcorner":
      return (
        <>
          <Wall color="#FDD6E4" />
          <Bunting colors={["#6AB0AF", "#FFD27A", "#fff"]} />
          <Easel x={50} y={90} />
          <rect x="190" y="70" width="70" height="56" rx="6" fill="#fff" {...S} />
          <circle cx="225" cy="98" r="16" fill="#6AB0AF" {...S} strokeWidth={2} />
          <rect x="280" y="80" width="70" height="56" rx="6" fill="#fff" {...S} />
          <path d="M290 126l18-28 14 18 10-12 16 22z" fill="#4ADD82" {...S} strokeWidth={2} />
          <Table x={180} y={198} w={180} color="#6AB0AF" />
          {["#FA699E", "#FFD27A", "#4ADD82", "#6AB0AF"].map((c, i) => (
            <rect key={c} x={200 + i * 14} y={176} width="8" height="22" rx="3" fill={c} {...S} strokeWidth={1.8} />
          ))}
          <rect x="268" y="184" width="70" height="14" rx="3" fill="#fff" {...S} strokeWidth={2} />
          <Kid x={130} y={262} scale={0.72} pose="stand" shirt="#6AB0AF" skin={SKIN_TONES[4]} hairStyle="pigtails" hair="#171717" />
        </>
      );
    case "reading":
      return (
        <>
          <Wall color="#FFF6E6" floor="#D3EAE9" />
          <Window x={260} y={50} w={100} h={90} />
          <Shelf x={40} y={90} />
          <Rug cx={250} cy={258} rx={110} color="#FDD6E4" />
          <rect x="170" y="180" width="70" height="50" rx="18" fill="#FA699E" {...S} />
          <rect x="250" y="190" width="56" height="40" rx="16" fill="#6AB0AF" {...S} />
          <Kid x={220} y={262} scale={0.7} pose="sit" shirt="#FFD27A" skin={SKIN_TONES[1]} />
          <rect x="226" y="208" width="26" height="18" rx="2" fill="#fff" {...S} strokeWidth={2} />
          <path d="M239 208v18" stroke={INK} strokeWidth="2" />
        </>
      );
    case "welcome":
      return (
        <>
          <rect width="400" height="300" fill="#D3EAE9" />
          <Tree x={56} y={240} s={0.9} />
          <Tree x={350} y={240} s={0.75} />
          <path d="M110 110l90-60 90 60z" fill="#FA699E" {...S} />
          <rect x="122" y="110" width="156" height="130" fill="#FFF6E6" {...S} />
          <rect x="176" y="168" width="48" height="72" rx="22" fill="#6AB0AF" {...S} />
          <circle cx="214" cy="206" r="3" fill={INK} />
          <rect x="135" y="130" width="34" height="30" rx="5" fill="#D3EAE9" {...S} strokeWidth={2} />
          <rect x="231" y="130" width="34" height="30" rx="5" fill="#D3EAE9" {...S} strokeWidth={2} />
          <rect x="150" y="76" width="100" height="24" rx="12" fill="#fff" {...S} strokeWidth={2} />
          <text x="200" y="94" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="15" fill={INK}>WELCOME</text>
          <path d="M0 240h400v60H0z" fill="#4ADD82" {...S} />
          <path d="M176 240l-20 60h88l-20-60z" fill="#FBE2B6" {...S} />
        </>
      );
    case "teachersday":
      return (
        <>
          <Wall color="#FDD6E4" />
          <Bunting />
          <Balloon x={48} y={90} color="#6AB0AF" />
          <Balloon x={352} y={84} color="#FFD27A" />
          <rect x="110" y="64" width="180" height="70" rx="14" fill="#fff" {...S} />
          <text x="200" y="96" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="20" fill={INK}>Thank You</text>
          <text x="200" y="120" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="600" fontSize="15" fill="#b3245a">Teachers!</text>
          <Kid x={130} y={262} scale={0.78} pose="cheer" shirt="#6AB0AF" skin={SKIN_TONES[0]} hairStyle="pigtails" />
          <Kid x={200} y={262} scale={0.78} pose="wave" shirt="#FFD27A" skin={SKIN_TONES[3]} hairStyle="curly" hair="#171717" />
          <Kid x={270} y={262} scale={0.78} pose="cheer" shirt="#4ADD82" skin={SKIN_TONES[2]} />
        </>
      );
    case "summercamp":
      return (
        <>
          <rect width="400" height="300" fill="#FFF6E6" />
          <Sun x={70} y={60} r={26} />
          <path d="M0 220q120-24 240 0t160-6v86H0z" fill="#4ADD82" {...S} />
          <path d="M230 220l60-100 60 100z" fill="#FA699E" {...S} />
          <path d="M290 120v100M290 220l-18-36h36z" stroke={INK} strokeWidth="2.5" fill="#FFF6E6" strokeLinejoin="round" />
          <path d="M290 120l4-18 16 6-16 6" fill="#FFD27A" {...S} strokeWidth={2} />
          <Kid x={120} y={262} scale={0.8} pose="cheer" shirt="#6AB0AF" skin={SKIN_TONES[4]} hairStyle="bun" />
          <Kid x={190} y={266} scale={0.72} pose="wave" shirt="#FA699E" skin={SKIN_TONES[1]} flip />
          <circle cx="360" cy="262" r="16" fill="#FFD27A" {...S} />
          <path d="M344 262h32" stroke={INK} strokeWidth="2" />
        </>
      );
    case "craft":
      return (
        <>
          <Wall color="#D3EAE9" />
          <rect x="40" y="46" width="320" height="100" rx="12" fill="#fff" {...S} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={58 + i * 76} y={60} width="60" height="70" rx="6" fill={["#FDD6E4", "#FFF6E6", "#D3EAE9", "#FDD6E4"][i]} {...S} strokeWidth={2} />
              <circle cx={88 + i * 76} cy={90} r="14" fill={["#FA699E", "#FFD27A", "#6AB0AF", "#4ADD82"][i]} {...S} strokeWidth={2} />
            </g>
          ))}
          <Table x={60} y={200} w={280} color="#FFD27A" />
          <path d="M150 198c10-30 40-30 50 0z" fill="#FA699E" {...S} />
          <rect x="220" y="182" width="50" height="16" rx="4" fill="#6AB0AF" {...S} strokeWidth={2} />
          <Kid x={110} y={262} scale={0.7} pose="stand" shirt="#FA699E" skin={SKIN_TONES[2]} hairStyle="curly" hair="#6b3f22" />
          <Kid x={300} y={262} scale={0.7} pose="wave" shirt="#4ADD82" skin={SKIN_TONES[0]} hairStyle="pigtails" flip />
        </>
      );
    case "circle":
      return (
        <>
          <Wall color="#FFF6E6" floor="#FDD6E4" />
          <Bunting colors={["#6AB0AF", "#FA699E"]} />
          <Window x={150} y={60} w={100} h={80} />
          <Rug cx={200} cy={262} rx={170} ry={28} color="#D3EAE9" />
          <Kid x={80} y={270} scale={0.66} pose="sit" shirt="#FA699E" skin={SKIN_TONES[0]} />
          <Kid x={150} y={274} scale={0.66} pose="sit" shirt="#FFD27A" skin={SKIN_TONES[3]} hairStyle="pigtails" hair="#171717" />
          <Kid x={230} y={274} scale={0.66} pose="sit" shirt="#4ADD82" skin={SKIN_TONES[1]} hairStyle="curly" />
          <Kid x={310} y={270} scale={0.66} pose="sit" shirt="#6AB0AF" skin={SKIN_TONES[2]} hairStyle="bun" />
        </>
      );
    case "blocks":
    default:
      return (
        <>
          <Wall color="#FDD6E4" floor="#FFF6E6" />
          <Window x={40} y={50} />
          <Shelf x={260} y={84} />
          <Blocks x={110} y={250} />
          <Blocks x={180} y={250} />
          <rect x="158" y="170" width="26" height="26" rx="3" fill="#4ADD82" {...S} />
          <Kid x={70} y={262} scale={0.72} pose="cheer" shirt="#6AB0AF" skin={SKIN_TONES[4]} />
          <Kid x={270} y={262} scale={0.72} pose="stand" shirt="#FFD27A" skin={SKIN_TONES[1]} hairStyle="pigtails" />
        </>
      );
  }
}

export function Scene({ kind, className, title }: { kind: SceneKind; className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <SceneBody kind={kind} />
    </svg>
  );
}
