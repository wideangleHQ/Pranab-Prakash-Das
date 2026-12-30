/** Content entities from docs/content-model.md, limited to the fields in use. */

export type VerificationStatus =
  "verified" | "reported" | "client_provided" | "unverified" | "rejected";

export interface LocalizedText {
  en: string;
  or?: string;
}

export interface ContentMetadata {
  id: string;
  verificationStatus: VerificationStatus;
  /**
   * Set only on records that hold bracketed placeholder copy and make no claim.
   * Remove it when real content is entered; the record then renders only once
   * its status is "verified".
   */
  isPlaceholder?: true;
  sourceIds: string[];
  displayOrder: number;
}

interface DatedRecord {
  /** Year or date as recorded. Null while unconfirmed. */
  startDate: string | null;
  /** Null when no end date is recorded; never read as "current". */
  endDate: string | null;
}

export interface Profile {
  id: string;
  fullName: string;
  popularName: string;
  designation: LocalizedText;
  shortIntroduction: LocalizedText;
  statement: LocalizedText;
  longIntroduction: LocalizedText;
  closingStatement: LocalizedText;
  portraitAssetId: string;
}

export interface CareerStatistic extends ContentMetadata {
  value: string;
  label: LocalizedText;
  supportingContext: LocalizedText;
  /** Fuller wording for assistive technology, e.g. an exact official title. */
  detail?: LocalizedText;
}

export interface CareerMilestone extends ContentMetadata, DatedRecord {
  title: LocalizedText;
  description: LocalizedText;
  imageAssetIds: string[];
  /** Marks major career transitions for stronger typographic emphasis. */
  featured?: boolean;
}

export interface PublicRole extends ContentMetadata, DatedRecord {
  title: LocalizedText;
  /** Organisational positions are LeadershipExperience records instead. */
  roleType: "elected" | "ministerial";
  /** Official designation with portfolio, as recorded. */
  designation: LocalizedText;
  responsibilities: LocalizedText;
}

export interface Contribution extends ContentMetadata {
  category: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  evidence: LocalizedText | null;
  /** Optional closing contextual paragraph for feature themes. */
  context?: LocalizedText | null;
  imageAssetIds: string[];
}

export interface LeadershipExperience extends ContentMetadata, DatedRecord {
  title: LocalizedText;
  /** Date or year shown on the card. */
  periodLabel?: LocalizedText;
  organisation: LocalizedText;
  description: LocalizedText;
  geographicScope: LocalizedText | null;
  historicalContext?: LocalizedText[];
  imageAssetIds?: string[];
}

export interface RegionalAssociation extends ContentMetadata {
  title: LocalizedText;
  description: LocalizedText;
  imageAssetIds: string[];
}

export interface PublicEngagement extends ContentMetadata {
  title: LocalizedText;
  description: LocalizedText;
  eventDate: LocalizedText;
  location: LocalizedText;
  imageAssetIds: string[];
}

export interface MediaCoverage extends ContentMetadata {
  /** Original publication headline, never rewritten. */
  headline: string;
  publication: string;
  publicationDate: string;
  url: string | null;
}

export interface PersonalInterest extends ContentMetadata {
  title: LocalizedText;
  description: LocalizedText;
  imageAssetIds: string[];
}

export interface ContactDetail extends ContentMetadata {
  label: LocalizedText;
  value: string;
  href: string | null;
}

export interface MediaAsset {
  id: string;
  /** Path under /public, or null until an approved photograph is supplied. */
  src: string | null;
  alt: LocalizedText;
  /** Shown in the reserved frame while no approved photograph exists. */
  placeholder: string;
  caption?: LocalizedText;
  credit?: string;
  usagePermission: "approved" | "pending" | "restricted";
  /** CSS object-position, e.g. "50% 20%". */
  focalPoint?: string;
}

export interface SourceRecord {
  id: string;
  title: string;
  publisher: string;
  sourceType:
    | "official_record"
    | "affidavit"
    | "government_document"
    | "media"
    | "client_provided"
    | "other";
  url: string | null;
  publicationDate: string | null;
  accessedAt: string;
  supportingDetail: string;
  reliability: "primary" | "secondary" | "contextual";
  /** Internal only. Never render. */
  notes?: string;
}
