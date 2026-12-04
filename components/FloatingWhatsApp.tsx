"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { buildWhatsAppUrl, GENERAL_WHATSAPP_TEXT } from "@/lib/whatsapp";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.3c-2.1 0-4.1-.6-5.9-1.6l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 9.9 9.9 5.2 16 5.2s11 4.7 11 10.6-4.9 10.5-11 10.5zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.6-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.7 5.9 5.1 2.9 1.1 3.5.9 4.1.9.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.4-.3-.7-.4z"
      />
    </svg>
  );
}

/**
 * Floating WhatsApp shortcut. Hides while the admission form or the footer is
 * on screen so it never covers form controls or footer links.
 */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = ["admission", "site-footer"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const hidden = new Set<Element>();
    let pastHero = window.scrollY > 300;
    const update = () => setVisible(pastHero && hidden.size === 0);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? hidden.add(e.target) : hidden.delete(e.target)));
        update();
      },
      { threshold: 0.05 },
    );
    targets.forEach((t) => io.observe(t));

    const onScroll = () => {
      pastHero = window.scrollY > 300;
      update();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="wa"
          href={buildWhatsAppUrl(GENERAL_WHATSAPP_TEXT)}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border-2 border-ink bg-green py-2 pl-2 pr-2 font-extrabold text-ink shadow-[0_4px_0_0_#171717] sm:bottom-6 sm:right-6 sm:pr-5"
          aria-label="Chat with us on WhatsApp (opens in a new tab)"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
            <WhatsAppGlyph className="h-7 w-7 text-[#128C4A]" />
          </span>
          <span className="hidden sm:inline">WhatsApp Us</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
