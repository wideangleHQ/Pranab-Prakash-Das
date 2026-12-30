import type { RegionalAssociation } from "@/types/content";

export const rootedInOdishaCopy = {
  eyebrow: "REGIONAL IDENTITY",
  // Split so the last word can take the accent colour.
  heading: ["Rooted in", "Odisha."],
  intro:
    "A land shaped by history, culture and tradition — Odisha represents the roots of a rich regional identity.",
} as const;

// Copy supplied by the client; no independent source is recorded for it.
export const regionalAssociations: RegionalAssociation[] = [
  {
    id: "regional-jajpur",
    title: { en: "Jajpur" },
    description: {
      en: "A historic region of Odisha, known for its deep cultural and archaeological heritage.",
    },
    imageAssetIds: [],
    verificationStatus: "client_provided",
    sourceIds: [],
    displayOrder: 1,
  },
  {
    id: "regional-biraja",
    title: { en: "Maa Biraja & Biraja Khetra" },
    description: {
      en: "An enduring symbol of Jajpur’s spiritual and cultural identity.",
    },
    imageAssetIds: [],
    verificationStatus: "client_provided",
    sourceIds: [],
    displayOrder: 2,
  },
  {
    id: "regional-heritage",
    title: { en: "Odisha’s Heritage" },
    description: {
      en: "A legacy of historic monuments, traditions and cultural expression.",
    },
    imageAssetIds: [],
    verificationStatus: "client_provided",
    sourceIds: [],
    displayOrder: 3,
  },
];
