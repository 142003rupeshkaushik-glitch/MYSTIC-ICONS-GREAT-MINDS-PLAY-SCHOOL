import { MessageCircle, Phone, MapPin, Clock } from "lucide-react";
import { CONTACT, HOURS, LINKS, NAV_ITEMS, PROGRAMS, SCHOOL } from "@/lib/constants";
import { Wordmark } from "./Navbar";
import { EnquiryButton } from "./ui/EnquiryButton";
import { Butterfly, Rainbow, Wave } from "./illustrations/Decor";

const SOCIAL_LABELS: Record<string, string> = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube" };

export function Footer({ home = "" }: { home?: string }) {
  const socials = Object.entries(LINKS.social).filter(([, url]) => Boolean(url));
  return (
    <footer id="site-footer" className="relative mt-0 bg-ink pt-20 text-cream">
      <Wave className="absolute -top-px left-0 h-10 w-full sm:h-14" fill="#FEEAF1" flip />
      <div className="container-page relative">
        {/* CTA band */}
        <div className="relative -mt-4 mb-14 flex flex-col items-center gap-6 overflow-hidden rounded-[2.25rem] border-2 border-cream bg-pink px-6 py-9 text-center text-ink sm:px-10 md:flex-row md:justify-between md:text-left">
          <Rainbow className="pointer-events-none absolute -bottom-6 -right-6 w-40 opacity-30" />
          <div className="relative">
            <p className="font-display text-2xl font-bold sm:text-3xl">Ready to begin a happy learning journey?</p>
            <p className="mt-1 font-semibold">{SCHOOL.supportingMessage}</p>
          </div>
          <EnquiryButton home={home} className="relative shrink-0">Admission Enquiry</EnquiryButton>
        </div>

        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <a href={`${home}#home`} className="inline-block rounded-2xl bg-cream px-4 py-3" aria-label="Mystic Icons Great Minds — home">
              <Wordmark />
            </a>
            <p className="mt-5 font-display text-xl font-semibold text-teal-light">“{SCHOOL.tagline}”</p>
            <p className="mt-2 text-cream/85">
              A warm play school and day care at Dwarka Mor, Delhi — popularly known as {SCHOOL.alternateName}.
            </p>
            <Butterfly className="mt-4 w-12 animate-float" wing="#6AB0AF" inner="#FA699E" />
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-lg font-semibold text-pink-light">Quick Links</h2>
            <ul className="mt-4 grid gap-2">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <a href={`${home}#${n.id}`} className="text-cream/90 underline-offset-4 hover:text-white hover:underline">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/privacy" className="text-cream/90 underline-offset-4 hover:text-white hover:underline">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-lg font-semibold text-pink-light">Programs</h2>
            <ul className="mt-4 grid gap-2">
              {PROGRAMS.map((p) => (
                <li key={p.id}>
                  <a href={`${home}#programs`} className="text-cream/90 underline-offset-4 hover:text-white hover:underline">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-pink-light">Visit &amp; Contact</h2>
            <ul className="mt-4 grid gap-3 text-cream/90">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <span>
                  {CONTACT.address.line1}, {CONTACT.address.line2}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <a href={LINKS.call} className="font-bold text-white underline-offset-4 hover:underline">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline-offset-4 hover:underline">
                  Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <span>
                  {HOURS.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: <span className="whitespace-nowrap">{h.hours}</span>
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            {socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-3">
                {socials.map(([key, url]) => (
                  <li key={key}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-cream px-3 py-1 font-bold hover:bg-cream hover:text-ink">
                      {SOCIAL_LABELS[key] ?? key}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/20 py-6 pb-24 text-center text-sm text-cream/75 sm:flex-row sm:pb-6 sm:text-left">
          <p>© 2026 {SCHOOL.name}. All Rights Reserved.</p>
          <a href="/privacy" className="underline-offset-4 hover:text-white hover:underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
