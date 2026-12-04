"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { Butterfly, Cloud, Flower } from "./illustrations/Decor";
import { Kid } from "./illustrations/Kid";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------------ */
/*  Reveal on scroll                                                        */
/* ------------------------------------------------------------------------ */

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article" | "header" | "figure";
};

export function Reveal({ children, className, delay = 0, y = 28, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

/** Staggers its RevealItem children as the group scrolls into view. */
export function RevealGroup({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={groupVariants}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={itemVariants}>
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------------ */
/*  Gentle parallax for decorative elements                                 */
/* ------------------------------------------------------------------------ */

export function Parallax({
  children,
  className,
  speed = 40,
}: {
  children: ReactNode;
  className?: string;
  /** pixels travelled across the element's scroll range */
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }} aria-hidden="true">
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------------ */
/*  Animated counter                                                        */
/* ------------------------------------------------------------------------ */

export function CountUp({ to, decimals = 0, className }: { to: number; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const final = to.toFixed(decimals);

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = v.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, to, decimals]);

  // Server/no-JS render shows the real value; animation starts from 0 once visible.
  return (
    <span ref={ref} className={className}>
      {final}
    </span>
  );
}

/* ------------------------------------------------------------------------ */
/*  Ambient butterflies                                                     */
/* ------------------------------------------------------------------------ */

export function FloatingButterfly({
  className,
  wing,
  inner,
  delay = 0,
  duration = 16,
}: {
  className?: string;
  wing?: string;
  inner?: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <div
      className={`pointer-events-none absolute animate-wander motion-desktop-only ${className ?? ""}`}
      style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
      aria-hidden="true"
    >
      <Butterfly className="h-full w-full" wing={wing} inner={inner} />
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/*  Playground slide — a child slides down as you scroll                    */
/* ------------------------------------------------------------------------ */

const SLIDE_PATH = "M168 66 C 200 66, 214 92, 236 122 S 282 176, 330 180 L 352 180";

export function PlaygroundSlide({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const kidRef = useRef<SVGGElement>(null);
  const reduce = useReducedMotion();
  const [length, setLength] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 85%", "end 35%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (pathRef.current) setLength(pathRef.current.getTotalLength());
  }, []);

  const place = (p: number) => {
    const path = pathRef.current;
    const kid = kidRef.current;
    if (!path || !kid || !length) return;
    const t = Math.min(1, Math.max(0, p));
    const at = path.getPointAtLength(t * length);
    const ahead = path.getPointAtLength(Math.min(length, t * length + 1));
    const angle = (Math.atan2(ahead.y - at.y, ahead.x - at.x) * 180) / Math.PI;
    kid.setAttribute("transform", `translate(${at.x} ${at.y}) rotate(${angle * 0.6})`);
  };

  useMotionValueEvent(smooth, "change", (p) => {
    if (!reduce) place(p);
  });

  useEffect(() => {
    // Initial placement (start of the slide, or the end when motion is reduced)
    place(reduce ? 1 : smooth.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, reduce]);

  const cheer = useTransform(smooth, [0.85, 1], [0, 1]);

  return (
    <div ref={sectionRef} className={className} aria-hidden="true">
      <svg viewBox="0 0 420 230" className="h-full w-full overflow-visible" focusable="false">
        {/* ground */}
        <path d="M10 216 Q210 196 410 216" fill="none" stroke="#171717" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="350" cy="214" rx="50" ry="8" fill="#4ADD82" opacity="0.5" />
        {/* ladder */}
        <g stroke="#171717" strokeWidth="3" strokeLinecap="round">
          <path d="M112 214 L134 66 M150 214 L166 66" />
          <path d="M131 90h33M127 118h33M123 146h33M119 174h33M115 202h33" />
        </g>
        {/* platform */}
        <rect x="124" y="56" width="52" height="12" rx="5" fill="#FA699E" stroke="#171717" strokeWidth="3" />
        {/* slide chute */}
        <path
          d="M168 60 C 204 60, 220 88, 242 118 S 286 170, 336 174 L 360 174 L 360 190 L 332 190 C 280 186, 246 150, 226 124 S 196 74, 168 74 Z"
          fill="#FFD27A"
          stroke="#171717"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M352 190 L352 214" stroke="#171717" strokeWidth="3" strokeLinecap="round" />
        <path ref={pathRef} d={SLIDE_PATH} fill="none" stroke="none" />
        {/* sliding child — sits on the path, offset upwards */}
        <g ref={kidRef} transform="translate(168 66)">
          <g transform="translate(-6 6)">
            <Kid scale={0.62} pose="sit" shirt="#6AB0AF" pants="#FA699E" skin="#C98E64" hairStyle="pigtails" hair="#171717" />
          </g>
        </g>
        {/* little celebration stars when the child lands */}
        <motion.g style={{ opacity: cheer }} transform="translate(392 152)">
          <path d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z" fill="#6AB0AF" stroke="#171717" strokeWidth="2" />
        </motion.g>
        <motion.g style={{ opacity: cheer }} transform="translate(380 120)">
          <path d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="#FA699E" stroke="#171717" strokeWidth="2" />
        </motion.g>
        <motion.g style={{ opacity: cheer }} transform="translate(300 128)">
          <path d="M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z" fill="#FFD27A" stroke="#171717" strokeWidth="2" />
        </motion.g>
      </svg>
    </div>
  );
}

/** Small scenic band between sections: slide, flowers, a cloud and a butterfly. */
export function PlaygroundBand() {
  return (
    <div className="relative mx-auto h-[190px] w-full max-w-5xl sm:h-[230px]" aria-hidden="true">
      <div className="absolute left-[4%] top-6 w-24 animate-drift opacity-90 sm:w-32">
        <Cloud />
      </div>
      <Flower className="absolute bottom-3 left-[14%] w-7 animate-sway sm:w-9" />
      <Flower className="absolute bottom-3 left-[20%] hidden w-7 animate-sway sm:block" petal="#6AB0AF" style={{ animationDelay: "-2s" }} />
      <PlaygroundSlide className="absolute bottom-0 left-1/2 h-full w-[min(92%,420px)] -translate-x-1/2" />
      <Flower className="absolute bottom-3 right-[12%] w-8 animate-sway" petal="#FFD27A" style={{ animationDelay: "-1s" }} />
      <FloatingButterfly className="right-[18%] top-4 h-9 w-10" wing="#6AB0AF" inner="#FDD6E4" duration={18} />
    </div>
  );
}
