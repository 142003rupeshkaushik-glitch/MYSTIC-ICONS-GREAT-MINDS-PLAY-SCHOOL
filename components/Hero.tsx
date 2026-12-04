import { ArrowDown, Sparkles } from "lucide-react";
import { RatingStars } from "./ui/RatingStars";
import { RATING } from "@/lib/constants";
import { EnquiryButton } from "./ui/EnquiryButton";
import { HeroScene } from "./illustrations/HeroScene";
import { AlphabetBlock, Cloud, PaperPlane, Pencil, Sparkle, Star, Wave } from "./illustrations/Decor";
import { FloatingButterfly, Parallax } from "./ScrollAnimations";

function Words({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`} className={`word-rise ${className ?? ""}`} style={{ ["--i" as string]: start + i }}>
          {w}
          {" "}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-6 sm:pt-10">
      {/* Ambient sky decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="dotted-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_60%_at_30%_30%,black,transparent)]" />
        <div className="absolute left-[2%] top-[6%] hidden w-28 animate-drift opacity-90 md:block lg:w-36">
          <Cloud />
        </div>
        <div className="absolute right-[38%] top-[4%] hidden w-24 animate-drift opacity-80 lg:block" style={{ animationDelay: "-8s", animationDuration: "28s" }}>
          <Cloud fill="#FFF6E6" />
        </div>
        <Star className="absolute left-[44%] top-[14%] hidden w-6 animate-twinkle md:block" />
        <Star className="absolute left-[8%] top-[52%] w-5 animate-twinkle" style={{ animationDelay: "-1.4s" }} fill="#FA699E" />
        <Sparkle className="absolute left-[30%] bottom-[18%] hidden w-5 animate-twinkle lg:block" style={{ animationDelay: "-2s" }} fill="#6AB0AF" />
      </div>

      <div className="container-page grid items-center gap-12 pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28">
        {/* Copy */}
        <div className="relative text-center lg:text-left">
          <p className="pop-in eyebrow bg-pink-mist" style={{ ["--d" as string]: "0ms" }}>
            <Sparkles className="h-4 w-4 text-pink-dark" aria-hidden="true" />
            <span className="hidden min-[420px]:inline">Play School &amp; Day Care · </span>Dwarka Mor, Delhi
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[2.6rem] font-bold leading-[1.04] text-ink min-[400px]:text-5xl sm:text-6xl xl:text-[4.6rem]"
          >
            <Words text="Little Steps Today," />
            <br className="hidden sm:block" />
            <span className="relative inline-block">
              <Words text="Great Minds" start={3} className="text-teal-dark" />
            </span>{" "}
            <Words text="Tomorrow!" start={5} className="squiggle" />
          </h1>

          <p
            className="pop-in mx-auto mt-6 max-w-xl text-lg text-ink-2 sm:text-xl lg:mx-0"
            style={{ ["--d" as string]: "550ms" }}
          >
            At Mystic Icons Great Minds, every little learner discovers, explores, plays and grows in a
            safe, caring and joyful environment.
          </p>

          <div
            className="pop-in mt-8 flex flex-col items-stretch gap-3 min-[420px]:flex-row min-[420px]:justify-center lg:justify-start"
            style={{ ["--d" as string]: "700ms" }}
          >
            <EnquiryButton className="text-lg">Explore Admissions</EnquiryButton>
            <a href="#about" className="btn btn-secondary text-lg">
              Discover Our School <ArrowDown className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          <div
            className="pop-in mt-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border-2 border-ink bg-white px-4 py-2.5 shadow-[var(--shadow-soft)]"
            style={{ ["--d" as string]: "850ms" }}
          >
            <RatingStars value={RATING.numeric} label={`Rated ${RATING.value} out of 5 on Google`} />
            <span className="font-bold text-ink">
              {RATING.value} ★ {RATING.source} Rating
            </span>
            <span className="hidden h-5 w-0.5 rounded bg-ink/20 min-[420px]:block" aria-hidden="true" />
            <span className="font-semibold text-ink-2">{RATING.count} Parent Reviews</span>
          </div>
        </div>

        {/* Illustration composition */}
        <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
          <div
            className="absolute inset-[6%_-2%_-4%_4%] -z-10 rounded-[46%_54%_40%_60%/55%_45%_55%_45%] bg-pink-light"
            aria-hidden="true"
          />
          <div
            className="absolute -left-4 bottom-10 -z-10 h-28 w-28 rounded-full bg-teal sm:h-36 sm:w-36"
            aria-hidden="true"
          />
          <div className="pop-in relative mx-auto w-[86%]" style={{ ["--d" as string]: "200ms" }}>
            <HeroScene className="h-auto w-full drop-shadow-[0_24px_30px_rgba(23,23,23,0.18)]" />
          </div>

          {/* Floating learning objects with gentle parallax */}
          <Parallax speed={30} className="absolute -left-1 top-[18%] w-16 sm:w-20">
            <AlphabetBlock letter="A" className="animate-float" />
          </Parallax>
          <Parallax speed={50} className="absolute right-0 top-[38%] w-14 sm:w-[4.5rem]">
            <AlphabetBlock
              letter="B"
              face="#FA699E"
              side="#D24A7D"
              top="#FDB3CE"
              className="animate-float"
              style={{ animationDelay: "-2.5s", ["--r" as string]: "8deg" }}
            />
          </Parallax>
          <Parallax speed={20} className="absolute -left-2 bottom-[12%] w-12 sm:w-16">
            <AlphabetBlock
              letter="C"
              face="#FFD27A"
              side="#E5AE4A"
              top="#FFE7B5"
              className="animate-float-slow"
              style={{ animationDelay: "-4s", ["--r" as string]: "-8deg" }}
            />
          </Parallax>
          <Parallax speed={60} className="absolute right-[6%] top-[2%] w-20 sm:w-24">
            <PaperPlane className="animate-float-slow" />
          </Parallax>
          <Parallax speed={35} className="absolute bottom-[3%] right-[4%] w-28 sm:w-36">
            <Pencil className="animate-float" style={{ ["--r" as string]: "-18deg", animationDelay: "-1s" }} />
          </Parallax>
          <Star className="absolute left-[12%] top-[4%] w-7 animate-twinkle" />
          <Sparkle className="absolute right-[2%] top-[62%] w-5 animate-twinkle" style={{ animationDelay: "-1s" }} />

          <FloatingButterfly className="left-[2%] top-[34%] h-10 w-11 sm:h-12 sm:w-14" />
          <FloatingButterfly
            className="right-[14%] top-[20%] hidden h-9 w-10 sm:block"
            wing="#6AB0AF"
            inner="#FDD6E4"
            delay={-6}
            duration={19}
          />
        </div>
      </div>

      <Wave className="absolute bottom-0 left-0 h-10 w-full sm:h-14" fill="#6AB0AF" />
    </section>
  );
}
