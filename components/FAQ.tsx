"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { FAQS, LINKS } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ScrollAnimations";
import { cn } from "@/lib/cn";

export function FAQ() {
  const uid = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-20 sm:py-28">
      <div className="container-page max-w-4xl">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          eyebrowClass="bg-teal-light"
          title={
            <>
              Parents Often <span className="text-teal-dark">Ask…</span>
            </>
          }
        />
        <RevealGroup as="ul" className="mt-12 grid gap-4">
          {FAQS.map((f, i) => {
            const isOpen = open.has(i);
            const btnId = `${uid}-q-${i}`;
            const panelId = `${uid}-a-${i}`;
            return (
              <RevealItem as="li" key={f.q}>
                <div
                  className={cn(
                    "overflow-hidden rounded-[1.5rem] border-2 border-ink transition-colors duration-300",
                    isOpen ? "bg-white shadow-[var(--shadow-pop)]" : "bg-cream-soft hover:bg-white",
                  )}
                >
                  <h3 className="font-sans text-base">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      className="flex w-full items-center justify-between gap-4 rounded-[1.4rem] px-5 py-4 text-left font-display text-lg font-semibold text-ink sm:px-6 sm:py-5 sm:text-xl"
                    >
                      <span>{f.q}</span>
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink transition-all duration-300",
                          isOpen ? "rotate-45 bg-pink" : "bg-teal-light",
                        )}
                        aria-hidden="true"
                      >
                        <Plus className="h-5 w-5" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-400 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                    inert={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-ink-2 sm:px-6 sm:pb-6">{f.a}</p>
                    </div>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <p className="mt-8 text-center text-ink-2">
          Still have a question?{" "}
          <a href={LINKS.call} className="font-bold text-teal-dark underline underline-offset-2">
            Call us
          </a>{" "}
          or{" "}
          <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="font-bold text-teal-dark underline underline-offset-2">
            message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </div>
    </section>
  );
}
