import { Kid, SKIN_TONES } from "./Kid";

const INK = "#171717";
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };

/**
 * The hero's arched "window into our little world": sky, rainbow, the school
 * house and children playing. Original illustration.
 */
export function HeroScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 520" className={className} role="img" aria-labelledby="hero-scene-title" focusable="false">
      <title id="hero-scene-title">
        Illustration of children playing outside a cheerful play school under a rainbow
      </title>
      <defs>
        <clipPath id="hero-arch">
          <path d="M0 520V240a240 240 0 01480 0v280z" />
        </clipPath>
      </defs>
      <g clipPath="url(#hero-arch)">
        <rect width="480" height="520" fill="#D3EAE9" />
        {/* sun rays */}
        <circle cx="240" cy="250" r="230" fill="#E8F4F3" />
        <circle cx="240" cy="250" r="160" fill="#DCEFEE" />
        {/* rainbow */}
        <g fill="none" strokeLinecap="round">
          <path d="M70 330a170 170 0 01340 0" stroke={INK} strokeWidth="26" />
          <path d="M70 330a170 170 0 01340 0" stroke="#FA699E" strokeWidth="20" />
          <path d="M96 330a144 144 0 01288 0" stroke={INK} strokeWidth="26" />
          <path d="M96 330a144 144 0 01288 0" stroke="#FFD27A" strokeWidth="20" />
          <path d="M122 330a118 118 0 01236 0" stroke={INK} strokeWidth="26" />
          <path d="M122 330a118 118 0 01236 0" stroke="#6AB0AF" strokeWidth="20" />
        </g>
        {/* sun */}
        <g>
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d="M390 74v-14" stroke={INK} strokeWidth="3.5" strokeLinecap="round" transform={`rotate(${i * 36} 390 108)`} />
          ))}
          <circle cx="390" cy="108" r="26" fill="#FFD27A" {...S} />
          <circle cx="381" cy="103" r="2.5" fill={INK} />
          <circle cx="399" cy="103" r="2.5" fill={INK} />
          <path d="M381 114q9 9 18 0" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </g>
        {/* hills */}
        <path d="M-10 380q120-60 250-10t250-20v180H-10z" fill="#9FD0CF" {...S} />
        <path d="M-10 420q140-40 260 0t240-10v120H-10z" fill="#4ADD82" {...S} />
        {/* school house */}
        <g>
          <rect x="150" y="270" width="180" height="150" rx="6" fill="#FFF6E6" {...S} />
          <path d="M136 276l104-76 104 76z" fill="#FA699E" {...S} />
          <rect x="200" y="226" width="80" height="30" rx="15" fill="#fff" {...S} strokeWidth={2.5} />
          <text x="240" y="247" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="18" fill={INK}>
            GMPS
          </text>
          <rect x="214" y="340" width="52" height="80" rx="26" fill="#6AB0AF" {...S} />
          <circle cx="255" cy="382" r="3.5" fill={INK} />
          <rect x="166" y="296" width="40" height="36" rx="8" fill="#D3EAE9" {...S} strokeWidth={2.5} />
          <path d="M186 296v36M166 314h40" stroke={INK} strokeWidth="2.5" />
          <rect x="274" y="296" width="40" height="36" rx="8" fill="#D3EAE9" {...S} strokeWidth={2.5} />
          <path d="M294 296v36M274 314h40" stroke={INK} strokeWidth="2.5" />
          {/* bunting */}
          <path d="M150 282q90 22 180 0" fill="none" stroke={INK} strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const x = 162 + i * 26;
            const y = 285 + Math.sin((i / 6) * Math.PI) * 9;
            return (
              <path key={i} d={`M${x - 7} ${y}h14l-7 13z`} fill={["#FFD27A", "#6AB0AF", "#FA699E", "#4ADD82"][i % 4]} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
            );
          })}
        </g>
        {/* tree */}
        <g>
          <rect x="70" y="350" width="16" height="70" fill="#C98E64" {...S} />
          <circle cx="78" cy="330" r="44" fill="#4ADD82" {...S} />
          <circle cx="62" cy="318" r="6" fill="#FA699E" {...S} strokeWidth={2} />
          <circle cx="94" cy="340" r="6" fill="#FA699E" {...S} strokeWidth={2} />
          <circle cx="84" cy="306" r="6" fill="#FFD27A" {...S} strokeWidth={2} />
        </g>
        {/* little slide on the right */}
        <g>
          <path d="M372 470l12-84M394 470l10-84" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M378 420h22M375 444h22" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <rect x="376" y="378" width="34" height="10" rx="4" fill="#FA699E" {...S} strokeWidth={2.5} />
          <path d="M406 380c22 0 30 30 52 80h-14c-18-40-26-66-40-68z" fill="#FFD27A" {...S} strokeWidth={2.5} />
        </g>
        {/* ground */}
        <path d="M-10 460q250-24 500 0v70H-10z" fill="#FBE2B6" {...S} />
        {/* children */}
        <Kid x={130} y={488} scale={0.95} pose="wave" shirt="#FA699E" pants="#6AB0AF" skin={SKIN_TONES[0]} hairStyle="pigtails" hair="#3B2A20" />
        <Kid x={230} y={496} scale={1.0} pose="cheer" shirt="#FFD27A" pants="#6AB0AF" skin={SKIN_TONES[3]} hairStyle="curly" hair="#171717" />
        <Kid x={330} y={490} scale={0.92} pose="wave" shirt="#6AB0AF" pants="#FA699E" skin={SKIN_TONES[2]} hairStyle="bun" hair="#6b3f22" flip />
        {/* ball */}
        <circle cx="282" cy="492" r="13" fill="#FA699E" {...S} strokeWidth={2.5} />
        <path d="M269 492h26M282 479v26" stroke={INK} strokeWidth="2" />
      </g>
      <path d="M1.5 518.5V240a238.5 238.5 0 01477 0v278.5z" fill="none" stroke={INK} strokeWidth="3" />
    </svg>
  );
}
