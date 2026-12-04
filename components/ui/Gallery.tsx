"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { GalleryItem } from "@/lib/constants";
import { PhotoOrScene } from "./PhotoOrScene";
import { itemVariants } from "../ScrollAnimations";
import { cn } from "@/lib/cn";

type Layout = "duo" | "feature";

/** Grid placement per item; layouts are designed for 2 ("duo") and 3 ("feature") photos. */
const SPANS: Record<Layout, string[]> = {
  duo: ["sm:col-span-2", ""],
  feature: ["sm:col-span-2 lg:col-span-2 lg:row-span-2", "", ""],
};

const GRID: Record<Layout, string> = {
  duo: "auto-rows-[280px] sm:grid-cols-3 sm:auto-rows-[360px] lg:auto-rows-[460px]",
  feature: "auto-rows-[280px] sm:grid-cols-2 sm:auto-rows-[300px] lg:grid-cols-3 lg:auto-rows-[225px]",
};

export function Gallery({ items, layout, label }: { items: GalleryItem[]; layout: Layout; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastIndex = useRef(0);

  const open = (i: number) => {
    lastIndex.current = i;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) {
      dialog.close();
      triggerRefs.current[lastIndex.current]?.focus();
    }
    if (index !== null) lastIndex.current = index;
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index !== null ? items[index] : null;

  return (
    <>
      <motion.ul
        className={cn(
          "grid gap-4 sm:gap-5",
          GRID[layout],
        )}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        aria-label={label}
      >
        {items.map((item, i) => (
          <motion.li key={item.id} variants={itemVariants} className={SPANS[layout][i] ?? ""}>
            <button
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => open(i)}
              className="group relative block h-full w-full overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white text-left shadow-[var(--shadow-pop)] transition-shadow duration-300 hover:shadow-[0_10px_0_0_#171717]"
              aria-label={`Open larger view: ${item.title}`}
            >
              <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                <PhotoOrScene
                  item={item}
                  sizes={i === 0 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                />
              </span>
              <span className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full border-2 border-ink bg-white/95 px-3.5 py-1.5">
                <span className="font-display text-sm font-semibold leading-tight sm:text-base">{item.title}</span>
                <Maximize2
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                />
              </span>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-labelledby="lightbox-title"
        className="m-auto max-h-[92dvh] w-[min(94vw,980px)] overflow-visible bg-transparent p-0 backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
      >
        <AnimatePresence mode="wait">
          {current && (
            <motion.figure
              key={current.id}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-[2rem] border-2 border-ink bg-cream-soft"
            >
              <div className="relative h-[min(70dvh,620px)] w-full bg-ink">
                <PhotoOrScene item={current} fit="contain" sizes="(min-width: 1024px) 980px, 94vw" />
              </div>
              <figcaption className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p id="lightbox-title" className="font-display text-xl font-bold sm:text-2xl">
                    {current.title}
                  </p>
                  <p className="text-ink-2">{current.caption}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="mr-1 text-sm font-bold text-ink-3" aria-live="polite">
                    {(index ?? 0) + 1} / {items.length}
                  </span>
                  <button type="button" onClick={() => step(-1)} className="btn btn-secondary btn-sm h-12 w-12 !p-0" aria-label="Previous image">
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => step(1)} className="btn btn-secondary btn-sm h-12 w-12 !p-0" aria-label="Next image">
                    <ChevronRight aria-hidden="true" />
                  </button>
                </div>
              </figcaption>
            </motion.figure>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={close}
          className="btn btn-pink absolute -right-2 -top-3 h-12 w-12 !p-0 sm:-right-4 sm:-top-4"
          aria-label="Close gallery"
          autoFocus
        >
          <X aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
