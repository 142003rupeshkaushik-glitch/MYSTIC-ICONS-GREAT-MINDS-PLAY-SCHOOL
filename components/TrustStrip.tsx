import { Blocks, HeartHandshake, MessageCircleHeart, Star } from "lucide-react";
import { RATING } from "@/lib/constants";
import { CountUp, RevealGroup, RevealItem } from "./ScrollAnimations";
import { Wave } from "./illustrations/Decor";

export function TrustStrip() {
  const items = [
    {
      icon: Star,
      value: <><CountUp to={RATING.numeric} decimals={1} />★</>,
      label: "Google Rating",
      bg: "bg-cream-soft",
    },
    {
      icon: MessageCircleHeart,
      value: <CountUp to={RATING.count} />,
      label: "Parent Reviews",
      bg: "bg-pink-mist",
    },
    {
      icon: HeartHandshake,
      value: "Caring",
      label: "& Supportive Environment",
      bg: "bg-cream-soft",
    },
    {
      icon: Blocks,
      value: "Learning",
      label: "Through Play",
      bg: "bg-pink-mist",
    },
  ];

  return (
    <section aria-label="Why families trust us" className="relative bg-teal pb-16 pt-6 sm:pb-20">
      <div className="container-page">
        <RevealGroup as="ul" className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {items.map(({ icon: Icon, value, label, bg }, i) => (
            <RevealItem as="li" key={label}>
              <div
                className={`card group flex h-full flex-col items-center gap-2 px-3 py-5 text-center transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:gap-4 sm:px-5 sm:text-left ${bg}`}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink transition-transform duration-300 group-hover:rotate-6 ${i % 2 ? "bg-teal-light" : "bg-pink-light"}`}
                  aria-hidden="true"
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-display text-2xl font-bold text-ink sm:text-[1.7rem]">{value}</span>
                  <span className="text-sm font-bold text-ink-2 sm:text-base">{label}</span>
                </span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
      <Wave className="absolute -bottom-px left-0 h-10 w-full sm:h-14" fill="#FFF7EC" />
    </section>
  );
}
