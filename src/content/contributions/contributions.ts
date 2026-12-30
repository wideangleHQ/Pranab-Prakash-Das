import type { Contribution } from "@/types/content";

export const contributionsCopy = {
  eyebrow: "BEYOND POLITICAL RESPONSIBILITIES",
  intro: [
    "Public life extends beyond legislative responsibilities. It also involves engagement with communities, attention to local concerns and an understanding of the social and cultural character of the region.",
    "During his association with Jajpur, Pranab Prakash Das's recorded areas of social and cultural engagement have included senior citizen welfare, farmers' interests, community health initiatives and the preservation of the region's heritage.",
  ],
} as const;

/**
 * Wording supplied by the client. No source read so far records these themes,
 * so each stays "client_provided"; raise to "verified" once one does.
 */
export const contributions: Contribution[] = [
  {
    id: "contribution-senior-welfare",
    category: { en: "Senior Citizen Welfare" },
    title: { en: "Senior Citizen Welfare" },
    summary: {
      en: "An area of engagement with older members of the community.",
    },
    evidence: {
      en: "A Senior Citizen Forum and periodic health camps for older people are among the social activities recorded in his Odisha Legislative Assembly profile. These reflect an identified area of engagement with the concerns and well-being of senior citizens.",
    },
    imageAssetIds: ["contribution-senior-welfare-photo"],
    verificationStatus: "client_provided",
    sourceIds: [],
    displayOrder: 1,
  },
  {
    id: "contribution-farmers",
    category: { en: "Agriculture" },
    title: { en: "Engagement with Farmers" },
    summary: {
      en: "Recognising the importance of agricultural communities.",
    },
    evidence: {
      en: "His Assembly profile also records a Council for Farmers among his social activities. The subject reflects an area of engagement with the farming community and the importance of agriculture in the social and economic life of the region.",
    },
    imageAssetIds: ["contribution-farmers-photo"],
    verificationStatus: "client_provided",
    sourceIds: [],
    displayOrder: 2,
  },
  {
    id: "contribution-community-health",
    category: { en: "Community Health" },
    title: { en: "Community Health Initiatives" },
    summary: {
      en: "Health outreach for vulnerable members of society.",
    },
    evidence: {
      en: "Periodic health camps for older people and people experiencing malnutrition are specifically mentioned in the official Assembly profile. These activities form part of the documented social engagement associated with his public life.",
    },
    imageAssetIds: ["contribution-community-health-photo"],
    verificationStatus: "client_provided",
    sourceIds: [],
    displayOrder: 3,
  },
  {
    id: "contribution-heritage",
    category: { en: "Cultural Heritage" },
    title: { en: "Heritage and Archaeological Preservation" },
    summary: {
      en: "Keeping Jajpur's cultural identity in focus.",
    },
    evidence: {
      en: "Jajpur, historically associated with Biraja Khetra, has a rich cultural and archaeological landscape. The Assembly profile identifies the prioritisation of Jajpur's cultural heritage as an area of interest. A separate published profile also records an interest in the reinstatement of Buddhist archaeological heritage at different places in the constituency.",
    },
    context: {
      en: "From the heritage of Biraja Khetra to the wider archaeological landscape of the region, this remains an important dimension of Jajpur's cultural identity.",
    },
    imageAssetIds: ["contribution-heritage-photo"],
    verificationStatus: "client_provided",
    sourceIds: ["source-jajpur-district"],
    displayOrder: 4,
  },
];
