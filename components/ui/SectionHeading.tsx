import type { ReactNode } from "react";
import { Reveal } from "../ScrollAnimations";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  id,
  eyebrowClass = "bg-white",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
  id?: string;
  eyebrowClass?: string;
  className?: string;
}) {
  return (
    <Reveal
      as="header"
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <p className={cn("eyebrow", eyebrowClass)}>{eyebrow}</p>
      <h2 id={id} className="section-title mt-4">
        {title}
      </h2>
      {lead && <p className="mt-4 text-lg text-ink-2">{lead}</p>}
    </Reveal>
  );
}
