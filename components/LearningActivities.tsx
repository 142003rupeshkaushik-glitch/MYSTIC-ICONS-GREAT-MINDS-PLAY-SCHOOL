import { ACTIVITIES } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ScrollAnimations";
import { ActivityArt } from "./illustrations/ActivityArt";
import { AlphabetBlock, Sparkle, Star } from "./illustrations/Decor";

const TINTS = ["bg-teal-light", "bg-pink-light", "bg-cream-deep", "bg-teal-light", "bg-pink-light"];

export function LearningActivities() {
  return (
    <section id="activities" aria-labelledby="activities-title" className="relative overflow-hidden py-20 sm:py-28">
      <AlphabetBlock letter="Z" className="pointer-events-none absolute -left-4 top-24 hidden w-16 animate-float-slow opacity-90 md:block" />
      <AlphabetBlock
        letter="Y"
        face="#FA699E"
        side="#D24A7D"
        top="#FDB3CE"
        className="pointer-events-none absolute -right-3 top-40 hidden w-14 animate-float md:block"
        style={{ animationDelay: "-3s" }}
      />
      <div className="container-page">
        <SectionHeading
          id="activities-title"
          eyebrow="Learning Through Play"
          eyebrowClass="bg-teal-light"
          title={
            <>
              Every Day Is an <span className="squiggle">Adventure</span> in Learning!
            </>
          }
          lead="Play is how little ones make sense of the world. Hover or tap a card to peek inside each activity."
        />

        <RevealGroup as="ul" className="mt-14 flex flex-wrap justify-center gap-6">
          {ACTIVITIES.map((a, i) => (
            <RevealItem
              as="li"
              key={a.kind}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <article
                tabIndex={0}
                aria-labelledby={`activity-${a.kind}`}
                className="card group relative flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_0_0_#171717] focus-visible:-translate-y-1.5"
              >
                {/* stars appear on hover */}
                <Star className="pointer-events-none absolute -right-3 -top-3 w-8 scale-50 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100" />
                <Sparkle className="pointer-events-none absolute -left-2 top-1/3 w-5 scale-50 opacity-0 transition-all delay-75 duration-300 group-hover:scale-100 group-hover:opacity-100" fill="#6AB0AF" />
                <Sparkle className="pointer-events-none absolute -bottom-2 right-10 w-4 scale-50 opacity-0 transition-all delay-150 duration-300 group-hover:scale-100 group-hover:opacity-100" />

                <div className={`flex h-36 items-center justify-center rounded-2xl border-2 border-ink ${TINTS[i]}`}>
                  <ActivityArt kind={a.kind} className="h-28 w-auto" />
                </div>
                <h3 id={`activity-${a.kind}`} className="mt-5 font-display text-xl font-bold sm:text-2xl">
                  {a.title}
                </h3>
                <p className="mt-2 font-semibold text-ink-2">{a.description}</p>
                <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 pointer-fine:grid-rows-[0fr] pointer-fine:group-hover:grid-rows-[1fr] pointer-fine:group-focus-within:grid-rows-[1fr]">
                  <p className="overflow-hidden text-ink-3">
                    <span className="block pt-3">{a.more}</span>
                  </p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
