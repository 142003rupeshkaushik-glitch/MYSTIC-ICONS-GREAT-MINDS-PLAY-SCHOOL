import Image from "next/image";
import { Check } from "lucide-react";
import { ABOUT_PHOTO } from "@/lib/constants";
import { Reveal, RevealGroup, RevealItem, FloatingButterfly } from "./ScrollAnimations";
import { Scene } from "./illustrations/Scenes";
import { AlphabetBlock, Flower, Heart, Leaf, Star } from "./illustrations/Decor";

const HIGHLIGHTS = [
  "A safe and welcoming environment",
  "Caring and supportive teachers",
  "Learning through play",
  "Creative and physical activities",
  "Confidence and independence",
  "Individual attention and settling-in support",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {/* Visual */}
        <Reveal className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute -inset-3 -z-10 rotate-[-3deg] rounded-[2.75rem] bg-teal" aria-hidden="true" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border-2 border-ink bg-white shadow-[var(--shadow-lift)]">
            {ABOUT_PHOTO.src ? (
              <Image
                src={ABOUT_PHOTO.src}
                alt={ABOUT_PHOTO.alt}
                fill
                sizes="(min-width: 1024px) 540px, 92vw"
                className="object-cover object-[50%_60%]"
              />
            ) : (
              <>
                <Scene kind="classroom" className="h-full w-full" title="Illustration of a cheerful preschool classroom" />
                <span className="absolute left-4 top-4 rounded-full border-2 border-ink bg-white/95 px-2.5 py-0.5 text-xs font-bold">
                  Illustration
                </span>
              </>
            )}
          </div>
          <div className="absolute -bottom-6 -right-2 flex items-center gap-2 rounded-2xl border-2 border-ink bg-white px-4 py-3 shadow-[var(--shadow-pop)] sm:-right-6">
            <Heart className="h-7 w-7" />
            <span className="font-display text-base font-semibold leading-tight">
              A second home
              <br />
              <span className="text-sm text-ink-2">for little learners</span>
            </span>
          </div>
          <AlphabetBlock letter="G" className="absolute -left-5 -top-6 w-14 animate-float sm:w-16" face="#FA699E" side="#D24A7D" top="#FDB3CE" />
          <Star className="absolute -right-3 -top-4 w-8 animate-twinkle" />
          <Flower className="absolute -bottom-8 left-4 w-9 animate-sway" petal="#6AB0AF" />
          <Leaf className="absolute -left-6 bottom-16 w-8 animate-float-slow" />
          <FloatingButterfly className="-right-4 top-1/3 h-9 w-10" delay={-3} />
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <p className="eyebrow bg-teal-light">About Our School</p>
            <h2 id="about-title" className="section-title mt-4">
              More Than a School, <span className="squiggle">A Second Home.</span>
            </h2>
            <p className="mt-5 text-lg text-ink-2">
              Mystic Icons Great Minds is a preschool and day care located at Dwarka Mor, Delhi. We
              believe that every child deserves a caring environment where curiosity is encouraged,
              confidence is developed and learning becomes a joyful experience.
            </p>
          </Reveal>
          <RevealGroup as="ul" className="mt-7 grid gap-3 sm:grid-cols-2">
            {HIGHLIGHTS.map((h, i) => (
              <RevealItem as="li" key={h}>
                <span className="flex h-full items-start gap-3 rounded-2xl border-2 border-ink/10 bg-white/70 p-3.5 font-semibold text-ink">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-ink ${i % 2 ? "bg-pink" : "bg-teal"}`}
                    aria-hidden="true"
                  >
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  {h}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal delay={0.1} className="mt-8">
            <a href="#programs" className="btn btn-primary">
              Discover Our Programs
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
