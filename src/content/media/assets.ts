import type { MediaAsset } from "@/types/content";

/**
 * Central media registry. To publish a photograph set `src`, write real alt
 * text, add the credit and set `usagePermission` to "approved". A null `src` on an
 * approved record means the file is imported in `photographs.ts`.
 */
export const mediaAssets: MediaAsset[] = [
  {
    id: "official-portrait",
    src: null,
    alt: { en: "" },
    placeholder: "[Approved portrait required]",
    usagePermission: "pending",
  },
  {
    id: "personal-portrait",
    src: null,
    alt: { en: "" },
    placeholder: "[Approved personal photograph required]",
    usagePermission: "pending",
  },
  {
    id: "milestone-photograph",
    src: null,
    alt: { en: "" },
    placeholder: "[Milestone photograph required]",
    usagePermission: "pending",
  },
  {
    id: "contribution-photograph",
    src: null,
    alt: { en: "" },
    placeholder: "[Contribution photograph required]",
    usagePermission: "pending",
  },
  {
    id: "role-2014-appointment-photo",
    src: null,
    alt: {
      en: "Swearing-in ceremony of the Chief Minister of Odisha and members of the Council of Ministers",
    },
    placeholder: "[Approved photograph to follow]",
    usagePermission: "approved",
  },
  {
    id: "role-2014-power-photo",
    src: null,
    alt: {
      en: "Electrical substation with transformers and steel transmission structures",
    },
    placeholder: "[Approved photograph to follow]",
    usagePermission: "approved",
  },
  {
    id: "role-2014-it-photo",
    src: null,
    alt: { en: "Modern grey office building with a landscaped garden" },
    placeholder: "[Approved photograph to follow]",
    usagePermission: "approved",
  },
  {
    id: "role-2015-development-photo",
    src: null,
    alt: {
      en: "Pranab Prakash Das, seated centre with papers, in an office meeting with two other men",
    },
    placeholder: "[Approved photograph to follow]",
    usagePermission: "approved",
  },
  {
    id: "role-2017-record-photo",
    src: null,
    alt: {
      en: "Pranab Prakash Das greeting supporters with folded hands amidst a crowd at an outdoor public gathering",
    },
    placeholder: "[Approved photograph to follow]",
    usagePermission: "approved",
  },
  {
    id: "contribution-senior-welfare-photo",
    src: null,
    alt: {
      en: "Pranab Prakash Das greeting attendees with folded hands at an outdoor public gathering",
    },
    focalPoint: "46% 32%",
    placeholder: "[Approved senior citizen welfare photograph required]",
    usagePermission: "approved",
  },
  {
    id: "contribution-farmers-photo",
    src: null,
    alt: {
      en: "Pranab Prakash Das smiling and greeting community members with folded hands under a canopy",
    },
    focalPoint: "65% 28%",
    placeholder: "[Approved agricultural community photograph required]",
    usagePermission: "approved",
  },
  {
    id: "contribution-community-health-photo",
    src: null,
    alt: {
      en: "Medical staff in masks handing medicines to villagers at a health camp",
    },
    focalPoint: "50% 30%",
    placeholder: "[Approved community health camp photograph required]",
    usagePermission: "approved",
  },
  {
    id: "contribution-heritage-photo",
    src: null,
    alt: {
      en: "Aerial view of excavated brick ruins and stupas surrounded by forest",
    },
    placeholder: "[Approved heritage photograph required]",
    usagePermission: "approved",
  },
  {
    id: "leadership-org-01-photo",
    src: null,
    placeholder: "[Approved photograph to follow]",
    alt: {
      en: "Pranab Prakash Das, with flower petals on his hair and shirt, greeting people in a crowd",
    },
    focalPoint: "18% 50%",
    usagePermission: "approved",
  },
  {
    id: "leadership-org-02-photo",
    src: null,
    placeholder: "[Approved photograph to follow]",
    alt: {
      en: "Pranab Prakash Das speaking at a flower-covered podium at an Ama Odisha Nabin Odisha event",
    },
    focalPoint: "52% 50%",
    usagePermission: "approved",
  },
  {
    id: "leadership-org-03-photo",
    src: null,
    placeholder: "[Approved photograph to follow]",
    alt: {
      en: "Pranab Prakash Das speaking into a microphone and gesturing on an outdoor stage",
    },
    credit: "Sambad",
    focalPoint: "48% 50%",
    usagePermission: "approved",
  },
  {
    id: "leadership-org-04-photo",
    src: null,
    placeholder: "[Approved photograph to follow]",
    alt: {
      en: "Pranab Prakash Das smiling in a crowd as a reporter holds out a microphone",
    },
    focalPoint: "31% 50%",
    usagePermission: "approved",
  },
  {
    id: "engagement-photograph",
    src: null,
    alt: { en: "" },
    placeholder: "[Event photograph required]",
    usagePermission: "pending",
  },
  {
    id: "interest-photograph",
    src: null,
    alt: { en: "" },
    placeholder: "[Approved photograph required]",
    usagePermission: "pending",
  },
];
