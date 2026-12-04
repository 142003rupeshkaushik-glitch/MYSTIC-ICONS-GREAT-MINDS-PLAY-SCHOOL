"use client";

import type { ProgramId } from "./constants";

/**
 * Tiny event bus that lets any "Enquire" button preselect a program in the
 * admission form, without prop drilling or a context provider.
 */
type Listener = (program: ProgramId | null) => void;

const listeners = new Set<Listener>();

export function requestEnquiry(program: ProgramId | null = null) {
  listeners.forEach((l) => l(program));
}

/** Subscribe to enquiry requests. Returns an unsubscribe function. */
export function onEnquiryRequest(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
