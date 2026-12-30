import type { ContactDetail } from "@/types/content";

export const closingCopy = {
  eyebrow: "A NOTE ON PUBLIC SERVICE",
  quoteContext: "Sambalpur campaign, March 2024",
  contactHeading: "Get in Touch",
  contactIntro: "For correspondence and public enquiries.",
} as const;

// Public channels only. Add a phone number or address only once the office
// confirms it; older directory entries are deliberately not stored here.
export const contactDetails: ContactDetail[] = [
  {
    id: "contact-email",
    label: { en: "Email — Official legislative directory" },
    value: "pp.das.ola@nic.in",
    href: "mailto:pp.das.ola@nic.in",
    // Supplied by the client; not found on any page checked.
    verificationStatus: "client_provided",
    sourceIds: [],
    displayOrder: 1,
  },
  {
    id: "contact-x",
    label: { en: "Public social profile" },
    value: "X: @pranabpdas",
    href: "https://x.com/pranabpdas",
    // News photo credits name this handle; the profile itself was not opened.
    verificationStatus: "client_provided",
    sourceIds: ["source-outlook-2024"],
    displayOrder: 2,
  },
];
