import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CONTACT, LINKS, SCHOOL } from "@/lib/constants";
import { Wordmark } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SCHOOL.name} handles information shared through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <header className="container-page flex items-center justify-between gap-4 py-5">
        <Link href="/" className="rounded-full" aria-label="Back to the home page">
          <Wordmark compact />
        </Link>
        <Link href="/" className="btn btn-secondary btn-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Home
        </Link>
      </header>
      <main id="main" className="container-page max-w-3xl pb-24 pt-8">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-ink-3">Last updated: 4 December 2026</p>

        <div className="mt-10 grid gap-8 text-lg text-ink-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink">
          <section>
            <h2>Who we are</h2>
            <p className="mt-2">
              This website belongs to {SCHOOL.name}, {CONTACT.address.line1}, {CONTACT.address.line2}.
            </p>
          </section>
          <section>
            <h2>Information you share with us</h2>
            <p className="mt-2">
              When you use the admission enquiry form, you may share a parent&apos;s name, your child&apos;s name and
              age, a contact number, the program you are interested in, a preferred visit date and an optional
              message. We use this information only to respond to your enquiry and to help you with admissions.
            </p>
          </section>
          <section>
            <h2>How enquiries are sent</h2>
            <p className="mt-2">
              Submitting the form prepares a WhatsApp message to the school. Nothing is sent until you press
              Send in WhatsApp, and messages sent through WhatsApp are also subject to WhatsApp&apos;s own privacy
              policy. If the school has enabled it, a copy of your enquiry may also be delivered securely to the
              school&apos;s own email or records system.
            </p>
          </section>
          <section>
            <h2>What we don&apos;t do</h2>
            <p className="mt-2">
              We do not sell your information or share it with third parties for marketing. This website does
              not use advertising trackers. The embedded Google Map is provided by Google and is subject to
              Google&apos;s privacy policy.
            </p>
          </section>
          <section>
            <h2>Your choices</h2>
            <p className="mt-2">
              To ask about, correct or delete information you have shared with us, please call{" "}
              <a href={LINKS.call} className="font-bold text-teal-dark underline underline-offset-2">
                {CONTACT.phoneDisplay}
              </a>{" "}
              or{" "}
              <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="font-bold text-teal-dark underline underline-offset-2">
                message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer home="/" />
    </>
  );
}
