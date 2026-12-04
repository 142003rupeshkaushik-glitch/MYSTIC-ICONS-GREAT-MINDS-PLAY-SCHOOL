"use client";

import type { ReactNode } from "react";
import type { ProgramId } from "@/lib/constants";
import { requestEnquiry } from "@/lib/enquiry-store";
import { cn } from "@/lib/cn";

/**
 * Any admission-related CTA. Scrolls to the enquiry form (works without JS
 * via the #admission anchor) and preselects a program when given.
 */
export function EnquiryButton({
  program = null,
  children,
  className,
  variant = "primary",
  onNavigate,
  home = "",
}: {
  program?: ProgramId | null;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "teal" | "pink";
  onNavigate?: () => void;
  /** Prefix for links from other pages, e.g. "/" */
  home?: string;
}) {
  return (
    <a
      href={`${home}#admission`}
      className={cn("btn", `btn-${variant}`, className)}
      onClick={() => {
        requestEnquiry(program);
        onNavigate?.();
      }}
    >
      {children}
    </a>
  );
}
