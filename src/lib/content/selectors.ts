import type { ContentMetadata } from "@/types/content";

/**
 * The only route from content records to the page. Keeps verified records and
 * labelled placeholders, in display order; every other status stays off the
 * page.
 */
// ponytail: "reported" is withheld too; admit it when attribution UI exists.
export function selectDisplayable<T extends ContentMetadata>(
  records: readonly T[],
): T[] {
  return records
    .filter((r) => r.isPlaceholder || r.verificationStatus === "verified")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function isPlaceholderText(text: string): boolean {
  return /^\[.+\]$/.test(text);
}

/** A missing end date is shown as "From …", never as a current position. */
export function formatPeriod(
  startDate: string | null,
  endDate: string | null,
): string {
  if (!startDate) return "[Period awaiting verification]";
  if (!endDate) return `From ${startDate}`;
  return startDate === endDate ? startDate : `${startDate}–${endDate}`;
}
