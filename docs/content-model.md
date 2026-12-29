# Content Model — Pranab Prakash Das Personal Profile Website

## 1. Purpose

This document defines the content structure, data organisation, relationships, editorial rules, and publishing requirements for the Pranab Prakash Das personal profile website.

The content model will serve as the foundation for implementing the website in Next.js.

It establishes how information is represented independently of how it is visually displayed.

The website will remain a single-page editorial experience, with all content organised into a continuous narrative.

### Primary objectives

- Maintain a single source of truth for profile information.
- Separate content data from presentation components.
- Preserve factual accuracy and source attribution.
- Support English and Odia content.
- Allow content updates without modifying unrelated components.
- Support multiple editorial presentation formats.
- Maintain consistency across the entire website.

---

## 2. Content Architecture Principles

### 2.1 Structured content

Content must be represented through clearly defined data entities rather than large blocks of hardcoded JSX.

### 2.2 Reusable information

A career milestone, photograph, source, or public engagement should be reusable wherever appropriate without duplicating its underlying information.

### 2.3 Verification-first publishing

Every factual claim must have an editorial verification status.

The system must never automatically treat client-provided or reported information as verified.

### 2.4 Presentation independence

Content records should not contain styling instructions such as colours, padding, font sizes, or animation settings.

Presentation belongs to the design system and component architecture.

### 2.5 Editorial flexibility

A content record may support different presentation formats, including:

- Editorial text blocks.
- Timeline entries.
- Large numerical highlights.
- Image-led stories.
- Horizontal sliders.
- Split image-and-text compositions.
- Compact metadata.
- Expandable information.

The same underlying data should not need to be rewritten for each layout.

---

## 3. Core Content Entities

The website will use the following primary content entities.

| Entity | Purpose |
|---|---|
| Profile | Core identity and introductory information |
| Biography | Early life, background and personal story |
| CareerMilestone | Political and professional timeline |
| CareerStatistic | Career highlights and numerical facts |
| PublicRole | Ministerial and organisational responsibilities |
| Contribution | Documented areas of public contribution |
| LeadershipExperience | Organisational and leadership activities |
| RegionalAssociation | Connection with Jajpur and Odisha |
| PublicEngagement | Events, visits and public activities |
| MediaCoverage | External publications and news references |
| PersonalInterest | Interests and activities beyond politics |
| MediaAsset | Photographs, videos and supporting media |
| SourceRecord | Evidence and verification information |
| ContactInformation | Approved public contact details |

These entities form the content layer of the website.

---

## 4. Profile Entity

The Profile entity stores the primary identity and introductory information.

### Required fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique profile identifier |
| fullName | string | Full legal/public name |
| popularName | string | Commonly used name |
| designation | string | Verified current public designation |
| partyAffiliation | string | Political party association |
| shortIntroduction | LocalizedText | Short introductory description |
| longIntroduction | LocalizedText | Extended profile introduction |
| portraitAssetId | string | Primary approved portrait |
| location | string | Primary geographical association |
| dateOfBirth | string or null | Verified date of birth |
| profileStatus | string | Draft, review or published |
| lastReviewedAt | date | Editorial review date |

### Important rules

- Do not invent or assume missing personal information.
- The current designation must be verified before publication.
- Political affiliation and historical positions must be represented accurately.
- The short introduction should be suitable for the hero section.
- The longer introduction should provide context without repeating the hero copy.

---

## 5. Biography Entity

This entity stores the personal background and early-life narrative.

### Suggested fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| title | LocalizedText | Biography heading |
| introduction | LocalizedText | Introductory paragraph |
| content | LocalizedText | Main biography |
| period | string | Relevant life period |
| imageAssetIds | string[] | Related approved photographs |
| sourceIds | string[] | Supporting sources |
| verificationStatus | VerificationStatus | Editorial status |
| displayOrder | number | Narrative ordering |

### Content categories

- Family background.
- Early life.
- Education.
- Personal influences.
- Entry into public life.

Only publish details supported by reliable information or explicitly approved and appropriately attributed personal accounts.

---

## 6. CareerMilestone Entity

This entity powers the leadership journey and career timeline.

Each milestone must be an independent record.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| title | LocalizedText | Milestone title |
| description | LocalizedText | Supporting explanation |
| startDate | string | Start date or year |
| endDate | string or null | End date, if applicable |
| datePrecision | enum | Day, month, year or approximate |
| category | enum | Election, appointment, ministerial, organisational, other |
| associatedRoleId | string or null | Related public role |
| imageAssetIds | string[] | Relevant photographs |
| sourceIds | string[] | Evidence references |
| verificationStatus | VerificationStatus | Editorial status |
| displayOrder | number | Timeline ordering |

### Timeline rules

- Arrange milestones chronologically.
- Do not invent exact dates when only the year is known.
- Distinguish electoral victories from appointments and organisational responsibilities.
- Do not present a reported appointment as an officially confirmed position.
- Clearly identify the beginning and end of historical responsibilities.

---

## 7. CareerStatistic Entity

This entity supports the Career at a Glance section.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| value | string | Numerical or textual value |
| label | LocalizedText | Short description |
| supportingContext | LocalizedText | Explanation of the figure |
| sourceIds | string[] | Supporting sources |
| verificationStatus | VerificationStatus | Editorial status |
| displayOrder | number | Presentation ordering |

### Content examples

Potential information categories:

- Years of public service.
- Number of electoral terms.
- Years associated with a particular constituency.
- Ministerial responsibilities.
- Organisational appointments.

All numerical claims must be calculated from verified dates or supported by an authoritative source.

Avoid decorative or exaggerated statistics.

---

## 8. PublicRole Entity

This entity stores formal responsibilities held during public and political life.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| title | LocalizedText | Official designation |
| organisation | string | Relevant institution or organisation |
| department | string or null | Department or portfolio |
| roleType | enum | Elected, ministerial, organisational, other |
| startDate | string | Beginning of responsibility |
| endDate | string or null | End of responsibility |
| responsibilities | LocalizedText | Verified description |
| relatedMilestoneIds | string[] | Related career milestones |
| sourceIds | string[] | Supporting evidence |
| verificationStatus | VerificationStatus | Editorial status |

### Rules

- Preserve official designation names.
- Distinguish elected positions from party responsibilities.
- Distinguish Minister of State and other ministerial ranks correctly.
- Do not combine multiple portfolios into one inaccurate designation.
- Historical positions must not be presented as current positions.

---

## 9. Contribution Entity

This entity powers the Areas of Public Contribution section.

It represents documented areas of work, participation or public engagement.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| title | LocalizedText | Contribution heading |
| category | enum | Public welfare, infrastructure, education, healthcare, culture, community, other |
| summary | LocalizedText | Short editorial description |
| detailedDescription | LocalizedText | Supporting information |
| period | string | Relevant period |
| location | string or null | Geographical association |
| evidence | LocalizedText | Documented supporting information |
| imageAssetIds | string[] | Related photographs |
| sourceIds | string[] | Supporting evidence |
| verificationStatus | VerificationStatus | Editorial status |
| displayOrder | number | Presentation ordering |

### Editorial requirements

This entity must distinguish between:

1. Directly documented work.
2. Participation in a programme or initiative.
3. Government or institutional achievements during a period of responsibility.
4. Broader regional developments.

Do not attribute every development in Jajpur or Odisha directly to an individual.

Claims of personal achievement must have evidence establishing the person's actual role.

---

## 10. LeadershipExperience Entity

This entity stores organisational leadership and party-related responsibilities.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| title | LocalizedText | Leadership responsibility |
| organisation | string | Organisation or institution |
| description | LocalizedText | Context and responsibility |
| startDate | string | Starting period |
| endDate | string or null | Ending period |
| geographicScope | string or null | Relevant geographical area |
| sourceIds | string[] | Supporting references |
| verificationStatus | VerificationStatus | Editorial status |
| displayOrder | number | Presentation ordering |

### Rules

- Organisational designations must be verified.
- Distinguish permanent appointments from temporary election responsibilities.
- Clearly identify the geographical scope of observer assignments.
- Avoid presenting party responsibilities as government offices.

---

## 11. RegionalAssociation Entity

This entity represents the subject's association with Jajpur and Odisha.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| title | LocalizedText | Regional topic |
| location | string | Relevant location |
| description | LocalizedText | Contextual narrative |
| historicalContext | LocalizedText | Cultural or historical background |
| relatedAssetIds | string[] | Supporting photographs |
| sourceIds | string[] | References |
| verificationStatus | VerificationStatus | Editorial status |
| displayOrder | number | Presentation ordering |

### Potential content areas

- Jajpur and its historical identity.
- Maa Biraja and Biraja Khetra.
- Odisha's cultural and historical heritage.
- Regional traditions and community identity.

The section should establish geographical and cultural context without making unsupported claims about personal achievements or affiliations.

---

## 12. PublicEngagement Entity

This entity stores public events, community engagements, visits and activities.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| title | LocalizedText | Event title |
| description | LocalizedText | Event context |
| eventDate | string or null | Date of event |
| location | string or null | Event location |
| eventType | enum | Public event, community visit, institutional, cultural, other |
| imageAssetIds | string[] | Event photographs |
| sourceIds | string[] | Evidence or references |
| verificationStatus | VerificationStatus | Editorial status |
| displayOrder | number | Presentation ordering |

### Publishing rules

- Confirm the event's date, location and context.
- Use authentic event photographs.
- Avoid presenting old events as recent activities.
- Do not publish photographs without appropriate usage approval.

---

## 13. MediaCoverage Entity

This entity stores external reporting and media references.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| headline | string | Original publication headline |
| publication | string | Media organisation |
| publicationDate | string | Original publication date |
| url | string | Original article URL |
| summary | LocalizedText | Neutral editorial summary |
| coverageType | enum | News, interview, profile, opinion, other |
| sourceIds | string[] | Related source records |
| editorialStatus | enum | Approved, review, excluded |
| displayOrder | number | Presentation ordering |

### Rules

- Preserve the original publication headline.
- Attribute statements to the publication or named speaker.
- Distinguish reporting from opinion.
- Do not present allegations as established facts.
- Include relevant responses or subsequent developments where necessary.
- Link to the original publication rather than reproducing full articles.

This section must not become a promotional-only media collection.

---

## 14. PersonalInterest Entity

This entity supports the section about personal interests beyond politics.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| title | LocalizedText | Interest title |
| description | LocalizedText | Short explanation |
| imageAssetIds | string[] | Approved related photographs |
| sourceIds | string[] | Supporting information |
| verificationStatus | VerificationStatus | Editorial status |
| displayOrder | number | Presentation ordering |

Potential topics may include reading, travelling, athletics, cricket, angling and cultural interests.

These are only candidate topics until confirmed.

Do not invent hobbies, preferences or personal stories.

---

## 15. MediaAsset Entity

All photographs and videos must be managed through a central media registry.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique media identifier |
| type | enum | Image, video |
| src | string | Asset path or approved URL |
| alt | LocalizedText | Accessible alternative text |
| caption | LocalizedText | Optional caption |
| credit | string | Photographer or source credit |
| usagePermission | enum | Approved, pending, restricted |
| subject | string | Identified subject |
| eventDate | string or null | Relevant date |
| category | enum | Portrait, archival, event, regional, personal, other |
| focalPoint | object | Optional image crop position |
| verificationStatus | VerificationStatus | Editorial status |

### Image integrity requirements

- Use authentic photographs of Pranab Prakash Das.
- Do not generate AI photographs that depict him.
- Do not fabricate events or historical scenes.
- Preserve original image context.
- Record image credits and usage permissions.
- Do not publish assets with pending or restricted usage permission.
- Use appropriate image variants for desktop, tablet and mobile.
- Provide meaningful alt text for informative images.

Decorative imagery should use empty alt text where appropriate.

---

## 16. SourceRecord Entity

This is one of the most important entities in the entire content model.

It provides a traceable evidence record for factual information.

### Fields

| Field | Type | Description |
|---|---|---|
| id | string | Unique source identifier |
| title | string | Source title |
| publisher | string | Publishing institution or organisation |
| sourceType | enum | Official record, affidavit, government document, media, client-provided, other |
| url | string or null | Source URL |
| publicationDate | string or null | Publication date |
| accessedAt | string | Date the source was reviewed |
| supportingDetail | string | Exact claim or information supported |
| reliability | enum | Primary, secondary, contextual |
| notes | string | Internal editorial notes |

### Source hierarchy

**Primary sources**
- Odisha Legislative Assembly records.
- Election affidavits and official election records.
- Government notifications.
- Official appointment announcements.
- Official institutional records.

**Secondary sources**
- Established newspapers.
- Credible news publications.
- Published interviews.

**Contextual sources**
- General historical and cultural references.
- Background information about Jajpur and Odisha.

Primary sources should be preferred for official designations, election history, dates and educational qualifications.

Secondary sources should be attributed appropriately.

---

## 17. Verification and Publishing System

Every factual content record must use a consistent verification status.

### VerificationStatus

| Status | Meaning | Publishing rule |
|---|---|---|
| verified | Supported by reliable evidence | May be published |
| reported | Reported by an identifiable source | Publish only with attribution and editorial approval |
| client_provided | Supplied by the client but not independently verified | Hold for review |
| unverified | Evidence is insufficient | Do not publish |
| rejected | Incorrect or contradicted information | Do not publish |

### Publishing workflow

1. Content is added to the relevant entity.
2. Supporting source records are attached.
3. Editorial verification is completed.
4. Content receives an approved verification status.
5. Content is reviewed for clarity and neutrality.
6. Content is published.

A record with an unverified or rejected status must never appear in the public website.

Reported information must not be silently converted into verified information.

### Important distinction

Verification of a source does not automatically establish every claim contained in that source.

Each factual claim must be assessed independently.

---

## 18. Localisation Model

The website should support English and Odia without duplicating the entire content database.

### LocalizedText structure

```ts
type LocalizedText = {
  en: string;
  or?: string;
};
```

### Rules

- English is the default language.
- Odia is supported for approved translated content.
- The language switch must preserve the visitor's current section or context.
- Do not automatically translate factual or political content without editorial review.
- Proper names, official designations and historical references must be translated carefully.
- Original official names should remain available where necessary.
- Missing translations must have a defined fallback rather than displaying empty content.

---

## 19. Recommended TypeScript Foundations

The following types establish shared content conventions.

```ts
export type VerificationStatus =
  | "verified"
  | "reported"
  | "client_provided"
  | "unverified"
  | "rejected";

export type LocalizedText = {
  en: string;
  or?: string;
};

export type DatePrecision =
  | "day"
  | "month"
  | "year"
  | "approximate";

export type EditorialStatus =
  | "draft"
  | "review"
  | "approved"
  | "published"
  | "archived";

export interface ContentMetadata {
  id: string;
  slug?: string;
  verificationStatus: VerificationStatus;
  sourceIds: string[];
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
  lastReviewedAt?: string;
}
```

All major content entities should extend or follow the shared metadata convention where appropriate.

Do not introduce unnecessary abstractions when a simpler type is sufficient.

---

## 20. Single-Page Section Mapping

The content entities must map to the approved single-page storytelling sequence.

| Website section | Primary content entities |
|---|---|
| Hero / Introduction | Profile, MediaAsset |
| Beyond the Position | Profile, Biography |
| Early Life & Background | Biography, MediaAsset |
| Career at a Glance | CareerStatistic |
| Journey of Leadership | CareerMilestone |
| Administrative Experience | PublicRole, CareerMilestone |
| Areas of Public Contribution | Contribution |
| Leadership Responsibilities | LeadershipExperience, PublicRole |
| Rooted in Odisha | RegionalAssociation |
| Public Life & Media | PublicEngagement, MediaCoverage |
| Personal Interests | PersonalInterest |
| Closing & Contact | Profile, ContactInformation |

The mapping is a presentation relationship, not a requirement to duplicate the underlying content.

---

## 21. Recommended Content Directory Structure

For the initial static-first Next.js implementation:

```text
src/
├── content/
│   ├── profile/
│   │   └── profile.ts
│   │
│   ├── biography/
│   │   └── biography.ts
│   │
│   ├── career/
│   │   ├── milestones.ts
│   │   ├── statistics.ts
│   │   └── public-roles.ts
│   │
│   ├── contributions/
│   │   └── contributions.ts
│   │
│   ├── leadership/
│   │   └── leadership.ts
│   │
│   ├── regional/
│   │   └── regional-association.ts
│   │
│   ├── public-life/
│   │   ├── engagements.ts
│   │   └── media-coverage.ts
│   │
│   ├── personal/
│   │   └── interests.ts
│   │
│   ├── media/
│   │   └── assets.ts
│   │
│   ├── sources/
│   │   └── source-records.ts
│   │
│   └── index.ts
│
├── types/
│   ├── content.ts
│   ├── profile.ts
│   ├── career.ts
│   ├── media.ts
│   └── sources.ts
│
└── lib/
    └── content/
        ├── selectors.ts
        ├── validation.ts
        └── localisation.ts
```

This is the recommended logical structure. It should be adapted to the actual repository rather than creating unnecessary folders or files.

---

## 22. Content Validation Requirements

Content validation must check:

- Unique IDs.
- Valid entity relationships.
- Valid source references.
- Valid date formats.
- Valid verification statuses.
- Required English content.
- Correct image paths.
- Approved media permissions.
- Valid external URLs.
- Consistent display ordering.
- No duplicate career milestones.
- No invalid or contradictory date ranges.

### Critical publishing validation

A content record cannot be published when:

- Its verification status is unverified, client_provided or rejected.
- Its required source records are missing.
- A required image has pending or restricted usage permission.
- Its publication status is not approved.
- Its content contains unresolved editorial placeholders.

Reported content requires explicit editorial approval and appropriate attribution.

---

## 23. Content Maintenance and Governance

The content system should remain maintainable as the subject's public career develops.

### Update requirements

- New appointments should be added as new records.
- Historical positions should retain their original dates.
- Existing published milestones should not be overwritten to reflect new positions.
- Updated designations should be supported by new evidence.
- Media coverage should preserve original publication information.
- Corrections should retain a traceable editorial history.
- Source references should be reviewed when a claim is updated.

### Content review

Review the following whenever a major update is made:

1. Current public designation.
2. Political and organisational responsibilities.
3. Career chronology.
4. Public contribution claims.
5. Media coverage and external links.
6. Image credits and permissions.
7. English and Odia content consistency.

---

## 24. Non-Goals

The initial content model does not require:

- A database.
- A content management system.
- An admin dashboard.
- User accounts or authentication.
- Real-time content updates.
- Complex content relationships.
- Automated political sentiment analysis.
- Automated translation of political or historical information.

The initial implementation should use structured TypeScript content modules and static generation.

A CMS can be considered later if the actual editorial workflow requires non-technical content editing.

---

## 25. Final Implementation Principles

The development team must follow these principles:

1. Keep content separate from UI components.
2. Maintain a central source registry.
3. Use typed content entities.
4. Avoid duplicated content records.
5. Preserve historical accuracy.
6. Use evidence-backed public claims.
7. Support English and Odia.
8. Keep media metadata centralised.
9. Validate content before publication.
10. Preserve the single-page editorial storytelling experience.

**Final principle:** The content model must make the website easier to maintain, easier to verify and easier to expand without making the implementation unnecessarily complicated.
