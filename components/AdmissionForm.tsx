"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  CalendarHeart,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Pencil,
  Phone,
  Send,
} from "lucide-react";
import { CONTACT, HOURS, LINKS, PROGRAMS, PROGRAM_LABELS, type ProgramId } from "@/lib/constants";
import { enquirySchema, todayInIndia, type EnquiryData, type EnquiryInput } from "@/lib/validation";
import { buildEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { onEnquiryRequest } from "@/lib/enquiry-store";
import { Reveal } from "./ScrollAnimations";
import { Butterfly, Star, Wave } from "./illustrations/Decor";
import { cn } from "@/lib/cn";

type Status = "idle" | "handoff" | "blocked";

const SUBMIT_COOLDOWN_MS = 4000;

const DEFAULTS: EnquiryInput = {
  parentName: "",
  childName: "",
  childAge: "",
  phone: "",
  program: undefined as unknown as ProgramId,
  visitDate: "",
  message: "",
  consent: false,
  website: "",
};

function FieldMessage({ id, error }: { id: string; error?: FieldError }) {
  if (!error?.message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-bold text-pink-dark">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{error.message}</span>
    </p>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor: string; children: ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block font-bold text-ink">
      {children}
      {optional ? (
        <span className="ml-1.5 text-sm font-semibold text-ink-3">(optional)</span>
      ) : (
        <span className="ml-0.5 text-pink-dark" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

const inputClass = (invalid: boolean) =>
  cn(
    "w-full rounded-2xl border-2 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-3/80 transition-shadow",
    "focus:outline-none focus-visible:outline-none focus:ring-4",
    invalid
      ? "border-pink-dark focus:ring-pink-light"
      : "border-ink/70 hover:border-ink focus:border-ink focus:ring-teal-light",
  );

export function AdmissionForm() {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lastSubmit = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [waUrl, setWaUrl] = useState<string>(LINKS.whatsapp);
  const [delivered, setDelivered] = useState(false);
  const [busy, setBusy] = useState(false);
  const [flash, setFlash] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    getFieldState,
    formState: { errors, submitCount },
  } = useForm<EnquiryInput, unknown, EnquiryData>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: DEFAULTS,
  });

  const selectedProgram = useWatch({ control, name: "program" });
  const messageLength = (useWatch({ control, name: "message" }) ?? "").length;

  // Preselect a program when any "Enquire for …" button is pressed
  useEffect(() => {
    let flashTimer: number | undefined;
    let focusTimer: number | undefined;
    const unsubscribe = onEnquiryRequest((program) => {
      setStatus("idle");
      if (program) {
        setValue("program", program, {
          shouldDirty: true,
          shouldValidate: getFieldState("program").isTouched,
        });
        setFlash(true);
        window.clearTimeout(flashTimer);
        flashTimer = window.setTimeout(() => setFlash(false), 1600);
      }
      // After the smooth scroll lands, move screen-reader focus to the form heading
      window.clearTimeout(focusTimer);
      focusTimer = window.setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 700);
    });
    return () => {
      unsubscribe();
      window.clearTimeout(flashTimer);
      window.clearTimeout(focusTimer);
    };
  }, [setValue, getFieldState]);

  const onValid = (data: EnquiryData) => {
    const now = Date.now();
    if (busy || now - lastSubmit.current < SUBMIT_COOLDOWN_MS) return;
    lastSubmit.current = now;
    setBusy(true);
    setDelivered(false);

    const url = buildWhatsAppUrl(buildEnquiryMessage(data));
    setWaUrl(url);

    // 1) Hand off to WhatsApp immediately (keeps the browser's user-gesture)
    const win = window.open(url, "_blank");
    if (win) win.opener = null;

    // 2) Optionally deliver to a configured backend (see app/api/enquiry/route.ts)
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((json: { delivered?: boolean } | null) => {
        if (json?.delivered) setDelivered(true);
      })
      .catch(() => {
        /* Backend optional — WhatsApp handoff remains the primary channel */
      })
      .finally(() => {
        window.clearTimeout(timeout);
        setBusy(false);
      });

    setStatus(win ? "handoff" : "blocked");
    window.setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 50);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => handleSubmit(onValid)(e);

  const errorCount = Object.keys(errors).filter((k) => k !== "website").length;

  return (
    <section id="admission" aria-labelledby="admission-title" className="relative bg-teal pb-24 pt-20 sm:pb-28 sm:pt-24">
      <Wave className="absolute -top-px left-0 h-10 w-full sm:h-14" fill="#FFF7EC" flip />
      <Wave className="absolute -bottom-px left-0 h-10 w-full sm:h-14" fill="#FFF7EC" />
      <div className="container-page relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* Intro & quick contact */}
        <Reveal className="relative lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Admission Enquiry</p>
          <h2 id="admission-title" className="section-title mt-4">
            Give Your Child a <span className="text-white [-webkit-text-stroke:1.5px_#171717] [paint-order:stroke_fill]">Beautiful</span> Beginning!
          </h2>
          <p className="mt-4 text-lg font-semibold text-ink">
            Let&apos;s take the first step towards a happy and meaningful learning journey.
          </p>

          <ul className="mt-8 grid gap-3">
            <li className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-white/90 p-4">
              <CalendarHeart className="mt-0.5 h-6 w-6 shrink-0 text-pink-dark" aria-hidden="true" />
              <span>
                <strong className="block">Book a School Visit</strong>
                <span className="text-ink-2">Pick a preferred date in the form and we&apos;ll get in touch to arrange it.</span>
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-white/90 p-4">
              <Send className="mt-0.5 h-6 w-6 shrink-0 text-teal-dark" aria-hidden="true" />
              <span>
                <strong className="block">How it works</strong>
                <span className="text-ink-2">
                  Submitting prepares a WhatsApp message with your details. Review it and press <em>Send</em> in WhatsApp.
                </span>
              </span>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={LINKS.call} className="btn btn-secondary">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
            </a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp Us
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-5 text-sm font-semibold text-ink">
            {HOURS.filter((h) => !h.closed).map((h) => (
              <span key={h.days} className="block">
                {h.days}: {h.hours}
              </span>
            ))}
          </p>
          <Butterfly className="absolute -top-6 right-2 hidden w-14 animate-float lg:block" wing="#FFF7EC" inner="#FA699E" />
        </Reveal>

        {/* Form card */}
        <Reveal delay={0.08}>
          <div className="relative rounded-[2.25rem] border-2 border-ink bg-cream-soft p-5 shadow-[0_10px_0_0_#171717] sm:p-8">
            <Star className="absolute -right-4 -top-5 w-10 animate-twinkle" />
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-2xl font-bold focus:outline-none sm:text-3xl"
            >
              {status === "idle" ? "Register Your Interest" : status === "handoff" ? "Almost there!" : "One last step"}
            </h3>

            <div aria-live="polite" className="sr-only">
              {submitCount > 0 && errorCount > 0
                ? `There ${errorCount === 1 ? "is 1 field" : `are ${errorCount} fields`} to fix before submitting.`
                : ""}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {status === "idle" ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={onSubmit}
                  noValidate
                  className="mt-6 grid gap-5"
                  aria-describedby={id("required-note")}
                >
                  <p id={id("required-note")} className="-mt-3 text-sm text-ink-3">
                    Fields marked <span className="text-pink-dark">*</span> are required.
                  </p>

                  {submitCount > 0 && errorCount > 0 && (
                    <div className="flex items-start gap-2 rounded-2xl border-2 border-pink-dark bg-pink-mist p-3 font-bold text-ink" role="alert">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-pink-dark" aria-hidden="true" />
                      Please check the {errorCount === 1 ? "highlighted field" : `${errorCount} highlighted fields`} below.
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Label htmlFor={id("parentName")}>Parent&apos;s Full Name</Label>
                      <input
                        id={id("parentName")}
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Priya Sharma"
                        className={inputClass(!!errors.parentName)}
                        aria-invalid={!!errors.parentName}
                        aria-describedby={errors.parentName ? id("parentName-err") : undefined}
                        aria-required="true"
                        {...register("parentName")}
                      />
                      <FieldMessage id={id("parentName-err")} error={errors.parentName} />
                    </div>

                    <div>
                      <Label htmlFor={id("childName")}>Child&apos;s Name</Label>
                      <input
                        id={id("childName")}
                        type="text"
                        autoComplete="off"
                        className={inputClass(!!errors.childName)}
                        aria-invalid={!!errors.childName}
                        aria-describedby={errors.childName ? id("childName-err") : undefined}
                        aria-required="true"
                        {...register("childName")}
                      />
                      <FieldMessage id={id("childName-err")} error={errors.childName} />
                    </div>

                    <div>
                      <Label htmlFor={id("childAge")}>Child&apos;s Age</Label>
                      <input
                        id={id("childAge")}
                        type="text"
                        autoComplete="off"
                        placeholder="e.g. 2 years 6 months"
                        className={inputClass(!!errors.childAge)}
                        aria-invalid={!!errors.childAge}
                        aria-describedby={errors.childAge ? id("childAge-err") : undefined}
                        aria-required="true"
                        {...register("childAge")}
                      />
                      <FieldMessage id={id("childAge-err")} error={errors.childAge} />
                    </div>

                    <div className="sm:col-span-2">
                      <Label htmlFor={id("phone")}>Contact Number</Label>
                      <div className="relative">
                        <span
                          className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r-2 border-ink/15 pl-4 pr-3 font-bold text-ink-2"
                          aria-hidden="true"
                        >
                          +91
                        </span>
                        <input
                          id={id("phone")}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          placeholder="98765 43210"
                          className={cn(inputClass(!!errors.phone), "pl-[4.25rem]")}
                          aria-invalid={!!errors.phone}
                          aria-describedby={cn(id("phone-hint"), errors.phone && id("phone-err")) || undefined}
                          aria-required="true"
                          {...register("phone")}
                        />
                      </div>
                      <p id={id("phone-hint")} className="mt-1.5 text-sm text-ink-3">
                        10-digit Indian mobile number.
                      </p>
                      <FieldMessage id={id("phone-err")} error={errors.phone} />
                    </div>
                  </div>

                  <fieldset
                    aria-describedby={errors.program ? id("program-err") : undefined}
                    className={cn("rounded-2xl transition-shadow duration-500", flash && "ring-4 ring-pink")}
                  >
                    <legend className="mb-2 font-bold text-ink">
                      Interested Program
                      <span className="ml-0.5 text-pink-dark" aria-hidden="true">
                        *
                      </span>
                    </legend>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {PROGRAMS.map((p) => {
                        const checked = selectedProgram === p.id;
                        return (
                          <label
                            key={p.id}
                            className={cn(
                              "relative flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 font-bold transition-all has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-ink",
                              checked
                                ? "border-ink bg-green shadow-[0_3px_0_0_#171717]"
                                : errors.program
                                  ? "border-pink-dark bg-white"
                                  : "border-ink/40 bg-white hover:border-ink",
                            )}
                          >
                            <input
                              type="radio"
                              value={p.id}
                              className="sr-only"
                              {...register("program")}
                            />
                            <span
                              className={cn(
                                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-ink",
                                checked ? "bg-ink" : "bg-white",
                              )}
                              aria-hidden="true"
                            >
                              {checked && <span className="h-2 w-2 rounded-full bg-white" />}
                            </span>
                            <span className="leading-tight">{PROGRAM_LABELS[p.id]}</span>
                          </label>
                        );
                      })}
                    </div>
                    <FieldMessage id={id("program-err")} error={errors.program as FieldError | undefined} />
                  </fieldset>

                  <div>
                    <Label htmlFor={id("visitDate")} optional>
                      Preferred Visit Date
                    </Label>
                    <input
                      id={id("visitDate")}
                      type="date"
                      onFocus={(e) => (e.currentTarget.min = todayInIndia())}
                      onPointerDown={(e) => (e.currentTarget.min = todayInIndia())}
                      className={cn(inputClass(!!errors.visitDate), "min-h-[3.25rem]")}
                      aria-invalid={!!errors.visitDate}
                      aria-describedby={cn(id("visit-hint"), errors.visitDate && id("visitDate-err")) || undefined}
                      {...register("visitDate")}
                    />
                    <p id={id("visit-hint")} className="mt-1.5 text-sm text-ink-3">
                      Monday to Saturday. The school will confirm a suitable time with you.
                    </p>
                    <FieldMessage id={id("visitDate-err")} error={errors.visitDate} />
                  </div>

                  <div>
                    <Label htmlFor={id("message")} optional>
                      Additional Message
                    </Label>
                    <textarea
                      id={id("message")}
                      rows={4}
                      maxLength={600}
                      placeholder="Anything you'd like us to know about your child or your questions."
                      className={cn(inputClass(!!errors.message), "resize-y")}
                      aria-invalid={!!errors.message}
                      aria-describedby={cn(id("message-count"), errors.message && id("message-err")) || undefined}
                      {...register("message")}
                    />
                    <p id={id("message-count")} className="mt-1 text-right text-xs font-semibold text-ink-3">
                      {messageLength}/600
                    </p>
                    <FieldMessage id={id("message-err")} error={errors.message} />
                  </div>

                  {/* Honeypot: hidden from people, catches bots */}
                  <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                    <label htmlFor={id("website")}>Leave this field empty</label>
                    <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 font-semibold text-ink">
                      <input
                        type="checkbox"
                        className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-2 border-ink accent-[#2b6968]"
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? id("consent-err") : undefined}
                        {...register("consent")}
                      />
                      <span>
                        I agree to be contacted regarding my enquiry.
                        <span className="ml-0.5 text-pink-dark" aria-hidden="true">
                          *
                        </span>
                      </span>
                    </label>
                    <FieldMessage id={id("consent-err")} error={errors.consent} />
                  </div>

                  <button type="submit" className="btn btn-primary w-full text-lg" disabled={busy} aria-busy={busy}>
                    {busy ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Preparing your enquiry…
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" aria-hidden="true" /> Submit Admission Enquiry
                      </>
                    )}
                  </button>
                  <p className="text-center text-sm text-ink-3">
                    Your details are only used to respond to your enquiry. See our{" "}
                    <a href="/privacy" className="font-bold text-teal-dark underline underline-offset-2">
                      Privacy Policy
                    </a>
                    .
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6"
                  role="status"
                >
                  {status === "handoff" ? (
                    <div className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-green/30 p-4">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                      <p className="font-semibold text-ink">
                        We&apos;ve opened WhatsApp with your enquiry ready to go.{" "}
                        <strong>Please review the message and press Send in WhatsApp</strong> so it reaches us.
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-pink-mist p-4">
                      <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-pink-dark" aria-hidden="true" />
                      <p className="font-semibold text-ink">
                        Your enquiry is ready. Your browser didn&apos;t open WhatsApp automatically — tap the button
                        below to open it, then press <strong>Send</strong>.
                      </p>
                    </div>
                  )}

                  {delivered && (
                    <p className="mt-3 flex items-center gap-2 font-semibold text-ink">
                      <CheckCircle2 className="h-5 w-5 text-teal-dark" aria-hidden="true" />
                      A copy of your enquiry has also been received by the school.
                    </p>
                  )}

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setStatus("handoff")}
                    className="btn btn-primary mt-6 w-full text-lg"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    {status === "handoff" ? "Open WhatsApp Again" : "Open WhatsApp to Send"}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>

                  <p className="mt-5 text-ink-2">
                    Sending an enquiry doesn&apos;t confirm admission — our team will get back to you to answer
                    your questions and guide you through the next steps. Prefer to talk? Call us on{" "}
                    <a href={LINKS.call} className="font-bold text-teal-dark underline underline-offset-2">
                      {CONTACT.phoneDisplay}
                    </a>
                    .
                  </p>

                  <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary mt-6">
                    <Pencil className="h-4 w-4" aria-hidden="true" /> Edit My Enquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
