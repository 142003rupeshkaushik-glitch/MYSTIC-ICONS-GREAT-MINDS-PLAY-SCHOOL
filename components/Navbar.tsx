"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { LINKS, NAV_ITEMS, SECTION_TO_NAV, CONTACT } from "@/lib/constants";
import { EnquiryButton } from "./ui/EnquiryButton";
import { BrandMark } from "./illustrations/Decor";
import { cn } from "@/lib/cn";

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <BrandMark className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-teal-dark">
          Mystic Icons
        </span>
        <span className="font-display text-xl font-bold text-ink sm:text-[1.4rem]">Great Minds</span>
        {!compact && (
          <span className="mt-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-pink-dark">
            Play School &amp; Day Care
          </span>
        )}
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const ids = Object.keys(SECTION_TO_NAV);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio);
          else visible.delete(e.target.id);
        });
        // Choose the visible section closest to the top of the viewport
        let best: string | null = null;
        let bestTop = Infinity;
        visible.forEach((_, id) => {
          const top = Math.abs(document.getElementById(id)!.getBoundingClientRect().top);
          if (top < bestTop) {
            bestTop = top;
            best = id;
          }
        });
        if (best) setActive(SECTION_TO_NAV[best] ?? "home");
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>("a,button"),
        ).concat(toggleRef.current ? [toggleRef.current] : []);
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the mobile menu if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-bold"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-[78rem] items-center justify-between gap-3 rounded-full border-2 px-3 py-2 transition-all duration-300 sm:px-5",
          scrolled || open
            ? "border-ink bg-cream-soft/95 shadow-[0_10px_30px_-14px_rgba(23,23,23,0.35)] backdrop-blur-md"
            : "border-transparent bg-cream/70",
        )}
      >
        <a href="#home" className="rounded-full" aria-label="Mystic Icons Great Minds — back to top" onClick={() => setOpen(false)}>
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative isolate rounded-full px-3 py-2 text-[0.95rem] font-bold transition-colors xl:px-3.5",
                  active === item.id ? "text-ink" : "text-ink-2 hover:text-ink",
                )}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-teal-light"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <EnquiryButton className="btn-sm hidden sm:inline-flex">Admission Enquiry</EnquiryButton>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-h-[calc(100dvh-6.5rem)] max-w-[78rem] overflow-y-auto rounded-[2rem] border-2 border-ink bg-cream-soft p-5 shadow-[var(--shadow-lift)] lg:hidden"
          >
            <ul className="grid gap-1">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-xl font-semibold",
                      active === item.id ? "bg-teal-light" : "hover:bg-white",
                    )}
                  >
                    {item.label}
                    <span aria-hidden="true" className="text-pink">●</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <EnquiryButton onNavigate={() => setOpen(false)}>Admission Enquiry</EnquiryButton>
              <a href={LINKS.call} className="btn btn-secondary">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {CONTACT.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
