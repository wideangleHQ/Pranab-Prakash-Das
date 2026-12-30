import type { CareerStatistic } from "@/types/content";

export const careerAtGlanceCopy = {
  eyebrow: "Public Leadership · Odisha",
  photographAlt:
    "Pranab Prakash Das greeting a public gathering with folded hands",
};

export const careerStatistics: CareerStatistic[] = [
  {
    id: "statistic-terms",
    value: "03",
    label: { en: "Assembly Terms" },
    supportingContext: { en: "Jajpur · 2009, 2014, 2019" },
    detail: {
      en: "Elected to the Odisha Legislative Assembly from Jajpur three consecutive times.",
    },
    verificationStatus: "verified",
    sourceIds: ["source-wikipedia", "source-myneta", "source-prs"],
    displayOrder: 1,
  },
  {
    id: "statistic-representation",
    value: "15",
    label: { en: "Years Representing Jajpur" },
    supportingContext: { en: "2009–2024" },
    verificationStatus: "verified",
    sourceIds: ["source-wikipedia", "source-prs"],
    displayOrder: 2,
  },
  {
    id: "statistic-ministerial",
    value: "2014–17",
    label: { en: "Ministerial Tenure" },
    supportingContext: { en: "Energy & Information Technology" },
    detail: {
      en: "Former Minister of State (Independent Charge) for Energy, Electronics and Information Technology, Government of Odisha.",
    },
    verificationStatus: "verified",
    sourceIds: ["source-wikipedia", "source-sambad-2017"],
    displayOrder: 3,
  },
  {
    id: "statistic-vice-president",
    value: "2025",
    label: { en: "BJD Vice-President" },
    supportingContext: { en: "Appointed May 2025" },
    detail: {
      en: "Appointed during the Biju Janata Dal’s organisational restructuring.",
    },
    verificationStatus: "verified",
    sourceIds: ["source-sambad-2025"],
    displayOrder: 4,
  },
];
