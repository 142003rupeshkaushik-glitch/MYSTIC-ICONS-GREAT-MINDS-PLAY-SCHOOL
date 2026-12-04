import { z } from "zod";
import { PROGRAM_IDS } from "./constants";

/**
 * Normalises an Indian mobile number: strips spaces, dashes, brackets and an
 * optional +91 / 91 / 0 prefix. Returns the 10-digit number (or the cleaned
 * input if it cannot be normalised).
 */
export function normaliseIndianMobile(input: string): string {
  let digits = input.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export function isValidIndianMobile(input: string): boolean {
  return /^[6-9]\d{9}$/.test(normaliseIndianMobile(input));
}

/** Today's date (YYYY-MM-DD) in India, so validation matches the school's calendar. */
export function todayInIndia(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function isSunday(isoDate: string): boolean {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 0;
}

const nameRegex = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;

export const enquirySchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Please enter the parent's full name.")
    .max(80, "Name is a little too long — please shorten it.")
    .regex(nameRegex, "Please use letters only for the name."),
  childName: z
    .string()
    .trim()
    .min(1, "Please enter your child's name.")
    .max(60, "Name is a little too long — please shorten it.")
    .regex(nameRegex, "Please use letters only for the name."),
  childAge: z
    .string()
    .trim()
    .min(1, "Please tell us your child's age.")
    .max(30, "Please keep the age short, e.g. 2 years 6 months."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter a contact number.")
    .refine(isValidIndianMobile, {
      message: "Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8 or 9).",
    }),
  program: z.enum(PROGRAM_IDS, { message: "Please choose the program you're interested in." }),
  visitDate: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), { message: "Please choose a valid date." })
    .refine((v) => v === "" || v >= todayInIndia(), { message: "Please choose today or a future date." })
    .refine((v) => v === "" || !isSunday(v), {
      message: "We're closed on Sundays — please choose Monday to Saturday.",
    }),
  message: z.string().trim().max(600, "Please keep your message under 600 characters."),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please agree to be contacted so we can respond to your enquiry.",
  }),
  /** Honeypot — must stay empty (hidden from people, visible to bots). */
  website: z.string().max(0).optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;
