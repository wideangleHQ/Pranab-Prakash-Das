/**
 * The 11 homepage sections in narrative order. Single source for section IDs,
 * headings and every navigation list.
 *
 * `primaryNav` puts a section in the desktop bar. `navParent` names the bar
 * link that stays highlighted while a section without its own link is in view.
 */
export const sections = [
  { id: "home", title: "Introduction" },
  {
    id: "beyond-position",
    title: "Beyond the Position",
    primaryNav: "About",
  },
  {
    id: "career-at-glance",
    title: "Career at a Glance",
    navParent: "leadership-journey",
  },
  {
    id: "leadership-journey",
    title: "Journey of Leadership",
    primaryNav: "Journey",
  },
  {
    id: "administrative-experience",
    title: "Administrative Experience & Ministerial Responsibilities",
    primaryNav: "Roles",
  },
  {
    id: "public-contributions",
    title: "Areas of Public Contribution",
    primaryNav: "Contributions",
  },
  {
    id: "leadership-responsibilities",
    title: "Leadership & Organisational Responsibilities",
    navParent: "administrative-experience",
  },
  {
    id: "rooted-in-odisha",
    title: "Rooted in Odisha",
    primaryNav: "Odisha",
  },
  {
    id: "closing-contact",
    title: "Closing Statement & Official Contact",
    primaryNav: "Contact",
  },
] as const satisfies readonly {
  id: string;
  title: string;
  primaryNav?: string;
  navParent?: string;
}[];

export type SectionId = (typeof sections)[number]["id"];
