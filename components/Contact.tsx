import { Clock, MapPin, MessageCircle, Navigation, Phone, Landmark } from "lucide-react";
import { CONTACT, HOURS, LINKS, SCHOOL } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ScrollAnimations";
import { EnquiryButton } from "./ui/EnquiryButton";
import { Flower, Wave } from "./illustrations/Decor";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-pink-mist pb-24 pt-20 sm:pb-28 sm:pt-24">
      <Wave className="absolute -top-px left-0 h-10 w-full sm:h-14" fill="#FFEFD2" flip />
      <div className="container-page relative">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact & Location"
          title={
            <>
              We&apos;d Love to <span className="squiggle">Meet You!</span>
            </>
          }
          lead="Drop by, give us a call or send a WhatsApp message — we're happy to help."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <address className="card relative h-full p-6 not-italic sm:p-8">
              <Flower className="absolute -right-3 -top-10 w-10 animate-sway" />
              <p className="font-display text-2xl font-bold leading-tight">{SCHOOL.name}</p>
              <ul className="mt-6 grid gap-5">
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-teal-light" aria-hidden="true">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="block">Address</strong>
                    {CONTACT.address.line1},
                    <br />
                    {CONTACT.address.line2}.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-pink-light" aria-hidden="true">
                    <Landmark className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="block">Landmark</strong>
                    {CONTACT.landmark}
                    <span className="block text-sm text-ink-3">Plus Code: {CONTACT.plusCode}</span>
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-teal-light" aria-hidden="true">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="block">Phone</strong>
                    <a href={LINKS.call} className="font-bold text-teal-dark underline underline-offset-2">
                      {CONTACT.phoneDisplay}
                    </a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-pink-light" aria-hidden="true">
                    <Clock className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <strong className="block">Operating Hours</strong>
                    <dl className="mt-1 grid gap-1">
                      {HOURS.map((h) => (
                        <div key={h.days} className="flex flex-wrap justify-between gap-x-4 border-b border-dashed border-ink/15 pb-1">
                          <dt className="font-semibold">{h.days}</dt>
                          <dd className={h.closed ? "font-bold text-pink-dark" : ""}>{h.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </span>
                </li>
              </ul>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <a href={LINKS.call} className="btn btn-primary btn-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
                </a>
                <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-teal btn-sm">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a href={LINKS.directions} target="_blank" rel="noopener noreferrer" className="btn btn-pink btn-sm">
                  <Navigation className="h-4 w-4" aria-hidden="true" /> Directions
                  <span className="sr-only">(opens Google Maps in a new tab)</span>
                </a>
              </div>
              <EnquiryButton variant="secondary" className="mt-3 w-full">
                Book a School Visit
              </EnquiryButton>
            </address>
          </Reveal>

          <Reveal delay={0.08} className="min-h-[360px]">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-[1.75rem] border-2 border-ink bg-teal-light shadow-[var(--shadow-pop)]">
              <iframe
                title={`Map showing the location of ${SCHOOL.shortName} near Dwarka Mor Metro Station`}
                src={LINKS.mapEmbed}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
