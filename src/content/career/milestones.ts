import type { CareerMilestone } from "@/types/content";

export const leadershipJourneyCopy = {
  eyebrow: "THE JOURNEY · 2009 — PRESENT",
  intro:
    "From elected representation in Jajpur to ministerial responsibilities and organisational leadership, explore the defining milestones in Pranab Prakash Das's public and political journey.",
} as const;

export const careerMilestones: CareerMilestone[] = [
  {
    id: "milestone-2009",
    startDate: "2009",
    endDate: null,
    title: { en: "First Election to the Odisha Legislative Assembly" },
    description: {
      en: "Elected as a Biju Janata Dal candidate from Jajpur, beginning his elected legislative career.",
    },
    imageAssetIds: [],
    featured: true,
    verificationStatus: "verified",
    sourceIds: ["source-wikipedia", "source-myneta"],
    displayOrder: 1,
  },
  {
    id: "milestone-2014",
    startDate: "2014",
    endDate: null,
    title: { en: "Re-elected and Appointed Minister of State" },
    description: {
      en: "Won a second consecutive Assembly election from Jajpur and joined the Odisha Council of Ministers with independent charge of Energy and Information Technology.",
    },
    imageAssetIds: [],
    featured: true,
    verificationStatus: "verified",
    sourceIds: ["source-nie-2014", "source-wikipedia", "source-myneta"],
    displayOrder: 2,
  },
  {
    id: "milestone-2017",
    startDate: "2017",
    endDate: null,
    title: { en: "Concluded Ministerial Tenure" },
    description: {
      en: "His ministerial responsibilities ended during the 2017 cabinet reshuffle, following his tenure in the Energy and Information Technology portfolios.",
    },
    imageAssetIds: [],
    verificationStatus: "verified",
    sourceIds: ["source-sambad-2017", "source-wikipedia"],
    displayOrder: 3,
  },
  {
    id: "milestone-2019",
    startDate: "2019",
    endDate: null,
    title: { en: "Third Consecutive Victory from Jajpur" },
    description: {
      en: "Re-elected to the Odisha Legislative Assembly for a third consecutive term. In November, he was appointed BJD General Secretary (Organisation).",
    },
    imageAssetIds: [],
    featured: true,
    verificationStatus: "verified",
    sourceIds: ["source-prs", "source-myneta", "source-nie-2020"],
    displayOrder: 4,
  },
  {
    id: "milestone-2020",
    startDate: "2020",
    endDate: null,
    title: { en: "Appointed BJD Organisational Secretary" },
    description: {
      en: "Elevated to the organisational secretary position, with responsibility for overseeing the party's organisational affairs.",
    },
    imageAssetIds: [],
    featured: true,
    verificationStatus: "verified",
    sourceIds: ["source-nie-2020"],
    displayOrder: 5,
  },
  {
    id: "milestone-2023",
    startDate: "2023",
    endDate: null,
    title: { en: "Appointed Observer for Four Odisha Districts" },
    description: {
      en: "Assigned BJD organisational observer responsibilities for Dhenkanal, Angul, Sambalpur and Keonjhar ahead of the 2024 elections.",
    },
    imageAssetIds: [],
    verificationStatus: "verified",
    sourceIds: ["source-prs"],
    displayOrder: 6,
  },
  {
    id: "milestone-2024",
    startDate: "2024",
    endDate: null,
    title: { en: "Contested the Sambalpur Lok Sabha Election" },
    description: {
      en: "Nominated as the BJD candidate from Sambalpur in the general election, contesting against Dharmendra Pradhan. He was not elected.",
    },
    imageAssetIds: [],
    verificationStatus: "verified",
    sourceIds: ["source-myneta"],
    displayOrder: 7,
  },
  {
    id: "milestone-2025",
    startDate: "2025",
    endDate: null,
    title: { en: "Appointed BJD Vice-President" },
    description: {
      en: "Elevated to vice-president during the party's organisational restructuring announced in May 2025.",
    },
    imageAssetIds: [],
    featured: true,
    verificationStatus: "verified",
    sourceIds: ["source-sambad-2025", "source-nie-2025"],
    displayOrder: 8,
  },
];
