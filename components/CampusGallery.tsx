import { Sparkles } from "lucide-react";
import { CAMPUS_GALLERY, CAMPUS_HIGHLIGHTS } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { Gallery } from "./ui/Gallery";
import { RevealGroup, RevealItem } from "./ScrollAnimations";
import { Cloud } from "./illustrations/Decor";

export function CampusGallery() {
  return (
    <section id="gallery" aria-labelledby="campus-title" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute right-[6%] top-10 hidden w-32 animate-drift opacity-90 md:block" aria-hidden="true">
        <Cloud />
      </div>
      <div className="container-page">
        <SectionHeading
          id="campus-title"
          eyebrow="Our Campus & Environment"
          eyebrowClass="bg-teal-light"
          title={
            <>
              A Happy Place to <span className="text-teal-dark">Learn, Play</span> &amp; Grow.
            </>
          }
          lead="Parents often tell us how bright, clean and welcoming our space feels. Take a little peek inside."
        />
        <RevealGroup as="ul" className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2.5">
          {CAMPUS_HIGHLIGHTS.map((h, i) => (
            <RevealItem as="li" key={h}>
              <span
                className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 font-bold ${
                  i % 2 ? "bg-pink-light" : "bg-white"
                }`}
              >
                <Sparkles className="h-4 w-4 text-pink-dark" aria-hidden="true" />
                {h}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="mt-12">
          <Gallery items={CAMPUS_GALLERY} layout="bento" label="Campus gallery" />
        </div>
      </div>
    </section>
  );
}
