"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink, Quote } from "lucide-react";
import { LINKS, RATING, TESTIMONIALS } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { RatingStars } from "./ui/RatingStars";
import { Reveal } from "./ScrollAnimations";
import { Sparkle, Star } from "./illustrations/Decor";

const CARD_TINTS = ["bg-white", "bg-pink-mist", "bg-teal-mist", "bg-cream-soft"];

/** Number of cards visible at once for the current viewport. */
function usePerView() {
  const [perView, setPerView] = useState(1);
  useEffect(() => {
    const md = window.matchMedia("(min-width: 768px)");
    const lg = window.matchMedia("(min-width: 1100px)");
    const update = () => setPerView(lg.matches ? 3 : md.matches ? 2 : 1);
    update();
    md.addEventListener("change", update);
    lg.addEventListener("change", update);
    return () => {
      md.removeEventListener("change", update);
      lg.removeEventListener("change", update);
    };
  }, []);
  return perView;
}

export function Testimonials() {
  const perView = usePerView();
  const reduce = useReducedMotion();
  const pages = Math.ceil(TESTIMONIALS.length / perView);
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);

  const current = Math.min(page, pages - 1);

  const go = useCallback(
    (dir: 1 | -1) => {
      setDirection(dir);
      setPage((p) => (Math.min(p, pages - 1) + dir + pages) % pages);
    },
    [pages],
  );

  const goTo = (i: number) => {
    setDirection(i > current ? 1 : -1);
    setPage(i);
  };

  // Gentle autoplay that pauses on hover/focus and when motion is reduced
  useEffect(() => {
    if (paused || reduce) return;
    const t = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(t);
  }, [paused, reduce, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  const visible = TESTIMONIALS.slice(current * perView, current * perView + perView);
  const reviewsUrl = LINKS.googleReviews || LINKS.googleMapsSearch;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative overflow-hidden py-20 sm:py-28">
      <Star className="pointer-events-none absolute right-[10%] top-20 hidden w-9 animate-twinkle md:block" />
      <Sparkle className="pointer-events-none absolute left-[7%] top-40 hidden w-6 animate-twinkle md:block" fill="#6AB0AF" />
      <div className="container-page">
        <SectionHeading
          id="reviews-title"
          eyebrow="Parent Testimonials"
          eyebrowClass="bg-pink-light"
          title={
            <>
              Words That Make Us <span className="text-pink-dark">Smile.</span>
            </>
          }
        />

        <Reveal className="mt-6 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border-2 border-ink bg-white px-5 py-3 shadow-[var(--shadow-pop)]">
            <span className="font-display text-3xl font-bold">{RATING.value}/5</span>
            <RatingStars value={RATING.numeric} size="h-5 w-5" label={`Rated ${RATING.value} out of 5 on Google`} />
            <span className="font-bold text-ink-2">
              {RATING.source} Rating · {RATING.count} Reviews
            </span>
          </div>
        </Reveal>

        <div
          className="relative mt-12"
          role="region"
          aria-roledescription="carousel"
          aria-label="Parent review excerpts"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="relative min-h-[300px] overflow-hidden px-1 py-3 sm:min-h-[290px]">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.ul
                key={`${perView}-${current}`}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ x: reduce ? 0 : d * 80, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (d: number) => ({ x: reduce ? 0 : d * -80, opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                className="grid cursor-grab touch-pan-y gap-5 active:cursor-grabbing md:grid-cols-2 min-[1100px]:grid-cols-3"
                aria-live={paused ? "polite" : "off"}
              >
                {visible.map((t, i) => {
                  const n = current * perView + i;
                  return (
                    <li
                      key={t.quote}
                      aria-roledescription="slide"
                      aria-label={`Review ${n + 1} of ${TESTIMONIALS.length}`}
                      className={`card flex h-full select-none flex-col p-6 sm:p-7 ${CARD_TINTS[n % CARD_TINTS.length]}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-teal" aria-hidden="true">
                          <Quote className="h-6 w-6" />
                        </span>
                        {t.rating ? (
                          <RatingStars value={t.rating} label={`Rated ${t.rating} out of 5`} />
                        ) : null}
                      </div>
                      <blockquote className="mt-5 flex-1">
                        <p className="font-display text-lg font-medium leading-relaxed text-ink sm:text-xl">“{t.quote}”</p>
                      </blockquote>
                      <p className="mt-5 flex items-center justify-between gap-2 border-t-2 border-dashed border-ink/15 pt-4 text-sm">
                        <span className="font-extrabold text-ink">Parent · Google review</span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 font-bold text-ink-2 ring-2 ring-ink/10">{t.theme}</span>
                      </p>
                    </li>
                  );
                })}
              </motion.ul>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="flex items-center gap-2" role="group" aria-label="Choose review page">
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show review page ${i + 1} of ${pages}`}
                  aria-current={i === current ? "true" : undefined}
                  className="flex h-11 w-8 items-center justify-center"
                >
                  <span
                    className={`block h-3 rounded-full border-2 border-ink transition-all duration-300 ${
                      i === current ? "w-8 bg-pink" : "w-3 bg-white"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button type="button" onClick={() => go(-1)} className="btn btn-secondary h-12 w-12 !p-0" aria-label="Previous reviews">
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} className="btn btn-secondary h-12 w-12 !p-0" aria-label="Next reviews">
                <ChevronRight aria-hidden="true" />
              </button>
              <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {LINKS.googleReviews ? "Explore Parent Reviews" : "Find Our Reviews on Google"}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
