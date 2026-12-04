import { CONTACT, PROGRAM_LABELS, SCHOOL } from "./constants";
import { normaliseIndianMobile, type EnquiryData } from "./validation";

/** Builds a wa.me link to the school's WhatsApp, optionally with a prefilled message. */
export function buildWhatsAppUrl(text?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

function formatVisitDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Creates a clear, readable enquiry message for WhatsApp. */
export function buildEnquiryMessage(data: EnquiryData): string {
  const lines = [
    `Hello ${SCHOOL.shortName}! 👋`,
    "I would like to make an admission enquiry.",
    "",
    `*Parent's Name:* ${data.parentName}`,
    `*Child's Name:* ${data.childName}`,
    `*Child's Age:* ${data.childAge}`,
    `*Contact Number:* +91 ${normaliseIndianMobile(data.phone)}`,
    `*Interested Program:* ${PROGRAM_LABELS[data.program]}`,
  ];
  if (data.visitDate) lines.push(`*Preferred Visit Date:* ${formatVisitDate(data.visitDate)}`);
  if (data.message) lines.push("", `*Message:* ${data.message}`);
  lines.push("", "I agree to be contacted regarding my enquiry. Thank you!");
  return lines.join("\n");
}

export const GENERAL_WHATSAPP_TEXT = `Hello ${SCHOOL.shortName}! I'd like to know more about admissions.`;
