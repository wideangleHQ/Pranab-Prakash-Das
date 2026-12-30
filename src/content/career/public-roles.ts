import type { PublicRole } from "@/types/content";

export const administrativeExperienceCopy = {
  eyebrow: "ADMINISTRATIVE EXPERIENCE · 2014–2017",
  heading: "Responsibilities in Government.",
  intro:
    "Between 2014 and 2017, Pranab Prakash Das served in the Odisha Government with ministerial responsibilities spanning Energy, Information Technology and Electronics, alongside additional responsibility for Disability Welfare.",
} as const;

/** Placeholders, one per role in display order, until it has a photograph. */
export const administrativeImages = [1, 2, 3, 4, 5].map(
  (n) => `/images/placeholders/government-0${n}.jpg`,
);

/**
 * Wording supplied by the client. None is fully confirmed by a source that has
 * been read, so each stays "client_provided"; raise to "verified" once it is.
 */
export const publicRoles: PublicRole[] = [
  {
    id: "role-2014-appointment",
    startDate: "2014",
    endDate: "2014",
    title: { en: "Assumed Ministerial Responsibility" },
    roleType: "ministerial",
    designation: {
      en: "Minister of State (Independent Charge), Energy and Information Technology.",
    },
    responsibilities: {
      en: "Following the 2014 Odisha Assembly election, Pranab Prakash Das joined the Council of Ministers with independent-charge responsibilities for Energy and Information Technology, alongside additional responsibility for Disability Welfare.",
    },
    verificationStatus: "client_provided",
    sourceIds: ["source-wikipedia", "source-nie-2014", "source-annual-2014"],
    displayOrder: 1,
  },
  {
    id: "role-2014-power",
    startDate: "2014",
    endDate: "2014",
    title: { en: "Advocated Power Infrastructure Investment" },
    roleType: "ministerial",
    designation: {
      en: "Minister of State (Independent Charge), Energy.",
    },
    responsibilities: {
      en: "During his tenure, he called for investment in electricity distribution and discussed transmission infrastructure at an Energy Conclave, highlighting the importance of strengthening Odisha's power sector.",
    },
    verificationStatus: "client_provided",
    sourceIds: [],
    displayOrder: 2,
  },
  {
    id: "role-2014-it",
    startDate: "2014",
    endDate: "2016",
    title: { en: "Promoted IT & Electronics Development" },
    roleType: "ministerial",
    designation: {
      en: "Minister responsible for Information Technology and Electronics.",
    },
    responsibilities: {
      en: "His ministerial engagement included proposals for additional Software Technology Park of India units in Odisha and efforts to encourage industry participation in the state's IT and electronics development.",
    },
    verificationStatus: "client_provided",
    sourceIds: ["source-bizodisha-2015", "source-orissapost-2015"],
    displayOrder: 3,
  },
  {
    id: "role-2015-development",
    startDate: "2015",
    endDate: "2016",
    title: { en: "Development Initiatives" },
    roleType: "ministerial",
    designation: {
      en: "Minister of State (Independent Charge), Energy.",
    },
    responsibilities: {
      en: "During this period, proposals and discussions addressed electricity distribution, rural electrification and infrastructure development. In 2015, he called for district electricity committees to monitor power-sector schemes and distribution infrastructure.",
    },
    verificationStatus: "client_provided",
    sourceIds: [],
    displayOrder: 4,
  },
  {
    id: "role-2017-record",
    startDate: "2017",
    endDate: "2017",
    title: { en: "Ministerial Portfolio Recorded in Government Records" },
    roleType: "ministerial",
    designation: {
      en: "Minister of State (Independent Charge), Energy, Electronics & Information Technology.",
    },
    responsibilities: {
      en: "The 2017 Odisha Reference Annual records his ministerial responsibilities for Energy and Electronics & Information Technology, with additional Disability Welfare responsibility recorded under the Women & Child Development Department.",
    },
    verificationStatus: "client_provided",
    sourceIds: ["source-annual-2017", "source-wikipedia"],
    displayOrder: 5,
  },
];
