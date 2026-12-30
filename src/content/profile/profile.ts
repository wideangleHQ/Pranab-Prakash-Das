import type { Profile } from "@/types/content";

export const profile: Profile = {
  id: "pranab-prakash-das",
  fullName: "Pranab Prakash Das",
  popularName: "Bobby Das",
  designation: { en: "[Verified designation required]" },
  shortIntroduction: { en: "[Verified introductory copy required]" },
  statement: {
    en: "Public life is shaped not only by the responsibilities one holds, but also by the people, places and experiences that give those responsibilities meaning.",
  },
  // Paragraphs are separated by a blank line.
  longIntroduction: {
    en: "For Pranab Prakash Das, his journey in public life has remained closely connected with Odisha and his roots in Jajpur. From representing his constituency in the Legislative Assembly to undertaking ministerial and organisational responsibilities, his public journey has encompassed different dimensions of political and community life.\n\nBeyond titles and positions, this story offers a closer look at the experiences, regional connections and responsibilities that have shaped his engagement with public life.",
  },
  // Direct quotation (PTI, 30 March 2024: source-outlook-2024). Do not edit.
  closingStatement: {
    en: "I am here to serve the people and take developmental works to the next level.",
  },
  portraitAssetId: "official-portrait",
};

/** Hero cover copy. Editorial direction supplied by the client; refine here. */
export const heroCopy = {
  eyebrow: "Odisha · Public Leadership",
  statement:
    "A journey shaped by public life, responsibility and a deep connection with Odisha.",
  introduction:
    "From his roots in Jajpur to his years in public office, explore the journey, responsibilities and experiences that have shaped his engagement with public life.",
  scrollLabel: "Explore the journey",
  portraitAlt: "Portrait of Pranab Prakash Das",
};

/** "Beyond the Position" copy. Original editorial text, not a quotation. */
export const beyondPositionCopy = {
  heading: "Public Life Is More Than a Position.",
  continueLabel: "Continue to career at a glance",
  photographAlt:
    "Pranab Prakash Das, Odisha public representative, speaking into a microphone at a public event",
};
