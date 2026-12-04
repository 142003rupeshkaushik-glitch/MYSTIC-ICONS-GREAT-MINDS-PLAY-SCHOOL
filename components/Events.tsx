import { CELEBRATIONS } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { Gallery } from "./ui/Gallery";
import { FloatingButterfly } from "./ScrollAnimations";
import { Star, Wave } from "./illustrations/Decor";

export function Events() {
  return (
    <section id="celebrations" aria-labelledby="events-title" className="relative bg-teal-mist pb-24 pt-20 sm:pb-28 sm:pt-24">
      <Wave className="absolute -top-px left-0 h-10 w-full sm:h-14" fill="#FFEFD2" flip />
      <Wave className="absolute -bottom-px left-0 h-10 w-full sm:h-14" fill="#FFEFD2" />
      <Star className="pointer-events-none absolute left-[8%] top-28 hidden w-8 animate-twinkle md:block" />
      <FloatingButterfly className="right-[8%] top-24 hidden h-10 w-11 md:block" delay={-4} />
      <div className="container-page relative">
        <SectionHeading
          id="events-title"
          eyebrow="Activities & Celebrations"
          eyebrowClass="bg-pink-light"
          title={
            <>
              Little Moments, <span className="squiggle">Big Memories!</span>
            </>
          }
          lead="From Teacher's Day to summer camp, every celebration is a chance to learn, laugh and grow together."
        />
        <div className="mt-12">
          <Gallery items={CELEBRATIONS} layout="mosaic" label="Activities and celebrations gallery" />
        </div>
      </div>
    </section>
  );
}
