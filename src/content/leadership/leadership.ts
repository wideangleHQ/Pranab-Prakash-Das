import type { LeadershipExperience } from "@/types/content";

export const leadershipOrganisationCopy = {
  eyebrow: "PARTY LEADERSHIP & ORGANISATION",
  heading: "Leadership Beyond the Legislature.",
  intro: [
    "Pranab Prakash Das has held several organisational responsibilities within the Biju Janata Dal, contributing to the party's state-level structure, district coordination and organisational activities.",
    "His roles have included overseeing organisational affairs, coordinating party responsibilities across districts and participating in the party's senior decision-making structure.",
  ],
} as const;

export const leadershipExperience: LeadershipExperience[] = [
  {
    id: "leadership-org-01",
    periodLabel: { en: "2019–2020" },
    title: { en: "Statewide Organisational Leadership" },
    organisation: {
      en: "General Secretary (Organisation) · Organisational Secretary",
    },
    description: {
      en: "His organisational responsibilities expanded within the Biju Janata Dal, culminating in his appointment as Organisational Secretary in March 2020. The role placed him in charge of overseeing the party's overall organisational affairs.",
    },
    historicalContext: [
      { en: "November 2019: Appointed General Secretary (Organisation)." },
      {
        en: "March 2020: Appointed Organisational Secretary by BJD president Naveen Patnaik.",
      },
      {
        en: "The Organisational Secretary position was a distinct appointment, not simply another name for the 2019 designation.",
      },
    ],
    startDate: "2019",
    endDate: "2025",
    geographicScope: null,
    imageAssetIds: ["leadership-org-01-photo"],
    verificationStatus: "verified",
    sourceIds: ["source-nie-2020"],
    displayOrder: 1,
  },
  {
    id: "leadership-org-02",
    periodLabel: { en: "2022–2025" },
    title: { en: "District-Level Coordination" },
    organisation: {
      en: "Party Observer · Regional Organisational Responsibilities",
    },
    description: {
      en: "He was entrusted with organisational responsibilities across multiple districts, including Keonjhar, Mayurbhanj, Dhenkanal, Angul and Sambalpur, as BJD restructured its district-level coordination ahead of the 2024 elections.",
    },
    historicalContext: [
      {
        en: "October 2022: Assigned responsibility for Keonjhar and Mayurbhanj.",
      },
      {
        en: "March 2023: Assigned as observer for Dhenkanal, Angul, Sambalpur and Keonjhar.",
      },
      {
        en: "January 2025: Assigned organisational work across Badachana, Rairangpur, Badasahi, Udala and Chhendipada.",
      },
    ],
    startDate: "2022",
    endDate: "2025",
    geographicScope: {
      en: "Keonjhar, Mayurbhanj, Dhenkanal, Angul, Sambalpur and assigned constituencies",
    },
    imageAssetIds: ["leadership-org-02-photo"],
    verificationStatus: "verified",
    sourceIds: ["source-nie-2022", "source-ie-2023", "source-ommcom-2025"],
    displayOrder: 2,
  },
  {
    id: "leadership-org-03",
    periodLabel: { en: "2025–Present" },
    title: { en: "State-Level Party Leadership" },
    organisation: {
      en: "Vice-President · Political Affairs Committee Member",
    },
    description: {
      en: "Following the party's 2025 organisational restructuring, he was appointed Vice-President and included in the Political Affairs Committee, the senior forum involved in the party's political decision-making.",
    },
    historicalContext: [
      { en: "May 2025: Appointed Vice-President." },
      { en: "Included in the BJD Political Affairs Committee." },
      {
        en: "The earlier Organisational Secretary position was abolished during this restructuring.",
      },
      {
        en: "His participation in subsequent PAC meetings in February and March 2026 was reported.",
      },
    ],
    startDate: "2025",
    endDate: null,
    geographicScope: null,
    imageAssetIds: ["leadership-org-03-photo"],
    verificationStatus: "verified",
    sourceIds: ["source-nie-2025", "source-sambad-2025"],
    displayOrder: 3,
  },
  {
    id: "leadership-org-04",
    periodLabel: { en: "October 2026" },
    title: { en: "Party Communication" },
    organisation: { en: "State Spokesperson" },
    description: {
      en: "In October 2026, he was included in the BJD's state spokesperson panel, adding a party communication responsibility to his documented organisational roles.",
    },
    historicalContext: [
      {
        en: "October 2026: Included among the state spokespersons announced by the BJD.",
      },
    ],
    startDate: "2026",
    endDate: null,
    geographicScope: null,
    imageAssetIds: ["leadership-org-04-photo"],
    verificationStatus: "verified",
    sourceIds: ["source-ommcom-2026"],
    displayOrder: 4,
  },
];
