# Implementation Guide — Pranab Prakash Das Personal Profile Website

## 1. Purpose

This document defines the development and implementation standards for the Pranab Prakash Das personal profile website.

It translates the approved design, architecture, content and interaction specifications into an actionable development process.

The objective is to build a premium, editorial-style, single-page profile website that is:

- Visually distinctive and professionally designed.
- Lightweight and performance-oriented.
- Responsive across all screen sizes.
- Accessible and comfortable to navigate.
- Structurally maintainable.
- Factually accurate and editorially responsible.
- Immersive without becoming visually or technically overwhelming.

This document is the implementation reference for developers and AI coding agents.

---

## 2. Documentation Priority

Before beginning implementation, the development team must study the project documentation in the following order:

1. `docs/design.md`
2. `docs/architecture.md`
3. `docs/content-model.md`
4. `docs/interaction-motion.md`
5. `docs/implementation-guide.md`

If the project contains additional relevant documentation, inspect it before making implementation decisions.

### Conflict resolution

- `design.md` governs visual decisions.
- `architecture.md` governs technical decisions.
- `content-model.md` governs content structures and editorial data.
- `interaction-motion.md` governs motion and interaction behaviour.
- `implementation-guide.md` governs implementation sequence, quality standards and acceptance criteria.

Do not independently reinterpret or override approved decisions without identifying the conflict and resolving it first.

---

## 3. Technology Foundation

Use the approved architecture as the primary technical reference.

### Core stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | Component architecture |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive layouts |
| shadcn/ui | Accessible UI primitives where required |
| Radix UI | Accessible interaction primitives |
| React Bits | Selective editorial visual effects |
| Motion for React | Complex motion where justified |
| Phosphor Icons | Consistent iconography |
| Next Image | Image optimisation |
| Vercel | Deployment |

### Implementation philosophy

Prefer native browser capabilities and lightweight solutions.

Do not install a library simply because it offers an attractive animation or component.

Every dependency must have a clear purpose.

Avoid multiple libraries providing the same functionality.

---

## 4. Development Phase Sequence

Implementation must follow a structured sequence.

### Phase 01 — Repository Inspection and Foundation

Before writing code:

- Inspect the existing repository.
- Read all relevant project documentation.
- Identify the current Next.js and React versions.
- Inspect installed dependencies.
- Review existing Tailwind configuration.
- Review available fonts and image assets.
- Identify existing reusable components.
- Check the current application entry points.
- Identify existing linting, formatting and build commands.

Do not replace existing configurations unnecessarily.

### Phase 02 — Design System Implementation

Implement the approved visual foundation before building the full page.

#### Typography

Configure:

- Instrument Serif.
- Instrument Sans.
- Noto Sans Oriya.

Use Next.js font optimisation where appropriate.

Define centralised font variables and typography utilities.

#### Colour tokens

Implement the approved palette as reusable design tokens.

```css
:root {
  --color-background: #F3F5F1;
  --color-primary: #087A35;
  --color-deep-green: #173D29;
  --color-charcoal: #252B26;
  --color-white: #FFFFFF;
  --color-pale-green: #DCE9DE;
  --color-muted-green: #586B5D;
  --color-muted-grey: #737B74;
  --color-border: #D6DED6;
  --color-dark-surface: #17251C;
}
```

These are the approved working design tokens, not a declaration of official BJD brand specifications.

#### Layout tokens

Establish:

- Responsive page gutters.
- Maximum content widths.
- Grid definitions.
- Section spacing.
- Typography scale.
- Border styles.
- Button dimensions.
- Image aspect ratios.

Do not scatter arbitrary values throughout components when a shared token is appropriate.

### Phase 03 — Global Layout and Navigation

Build the global interface:

- Site header.
- Primary navigation.
- Mobile navigation.
- Main content wrapper.
- Section navigation behaviour.
- Footer.
- Global responsive layout.

Navigation requirements:

- Clear section labels.
- Comfortable clickable areas.
- Smooth and predictable navigation.
- Active-section indication where useful.
- Accessible keyboard operation.
- Mobile-friendly menu.
- No unnecessary navigation complexity.

The website must remain usable without scroll-triggered JavaScript.

### Phase 04 — Content Model Integration

Implement the content entities defined in `content-model.md`.

Use typed TypeScript modules as the initial content source.

Create centralised selectors for retrieving and organising content.

Do not place extensive biographical information directly inside JSX components.

#### Important requirements

- Maintain unique content IDs.
- Maintain source references.
- Preserve verification status.
- Preserve original dates and designations.
- Use structured English and Odia content.
- Maintain centralised media metadata.
- Avoid duplicated content records.

Unverified information must not appear on the public website.

Reported information must retain its attribution and editorial approval requirements.

### Phase 05 — Section Implementation

Implement the page according to the approved content architecture.

Recommended sequence:

1. Hero / Introduction.
2. Beyond the Position.
3. Career at a Glance.
4. Journey of Leadership.
5. Administrative Experience & Ministerial Responsibilities.
6. Areas of Public Contribution.
7. Leadership & Organisational Responsibilities.
8. Rooted in Odisha.
9. Public Life, Events & Media.
10. Personal Interests & Beyond Politics.
11. Closing Statement & Official Contact.

Each section should be developed as an independent, reusable component.

Example:

```text
components/
└── sections/
    ├── HeroSection.tsx
    ├── BeyondPositionSection.tsx
    ├── CareerAtGlanceSection.tsx
    ├── LeadershipJourneySection.tsx
    ├── AdministrativeExperienceSection.tsx
    ├── ContributionsSection.tsx
    ├── LeadershipSection.tsx
    ├── OdishaSection.tsx
    ├── PublicLifeSection.tsx
    ├── PersonalInterestsSection.tsx
    └── ContactSection.tsx
```

The final folder structure may be adapted to the existing repository.

Do not create unnecessary abstraction layers.

### Phase 06 — Motion and Interactions

Implement the approved interaction system from `interaction-motion.md`.

Prioritise:

- Text reveals.
- Image reveals.
- Subtle scroll-based transitions.
- Selected sticky editorial storytelling.
- Horizontal content sliders.
- Button micro-interactions.
- Navigation transitions.
- Gallery interactions.

Implement CSS-first motion wherever possible.

Use Motion for React only when native CSS or browser capabilities are insufficient.

Motion must never interfere with reading, scrolling or navigation.

### Phase 07 — Responsive Refinement

Test and refine every section across mobile, tablet, laptop and desktop.

Responsive implementation must be considered during initial development, not added as a final patch.

### Phase 08 — Performance, Accessibility and SEO

Complete technical optimisation, accessibility checks and search-engine configuration.

### Phase 09 — Final QA and Deployment

Run all build, lint, responsive, accessibility and performance checks.

Only deploy after resolving critical issues.

---

## 5. Component Development Standards

### Component structure

Components should have clear responsibilities.

Separate:

- Section composition.
- Reusable editorial components.
- UI primitives.
- Content data.
- Motion behaviour.
- Utility functions.

### Reusable editorial components

Build reusable components where repeated patterns genuinely exist.

Potential components:

- EditorialHeading.
- SectionIntroduction.
- ImageTextSplit.
- FullBleedImage.
- CareerTimeline.
- StatisticDisplay.
- HorizontalStorySlider.
- EditorialImageGallery.
- QuoteOrStatement.
- MediaCoverageItem.
- SectionNavigation.

Do not force every section into a common card component.

The visual identity depends on variation, composition and hierarchy.

### Component rules

- Use functional React components.
- Use TypeScript interfaces or types for component props.
- Keep components focused.
- Avoid deeply nested conditional rendering.
- Avoid unnecessary client components.
- Keep reusable logic outside presentation components.
- Use semantic HTML.
- Ensure all interactive elements have accessible names.
- Avoid unnecessary state management.

---

## 6. Client and Server Component Strategy

Use Server Components by default.

Client Components should only be introduced when browser-side interaction is genuinely required.

### Suitable Client Components

- Mobile navigation.
- Interactive sliders.
- Image lightbox.
- Scroll-dependent interactions.
- Complex animated elements.
- Language switcher where client-side state is needed.

### Server Component responsibilities

- Rendering static profile content.
- Rendering biography and career information.
- Rendering structured editorial sections.
- Rendering SEO metadata.
- Rendering static media collections.

Avoid converting entire sections or the entire application into Client Components simply to support one small interaction.

---

## 7. Responsive Implementation Standards

The website must maintain its editorial identity across devices.

### Desktop

- Large expressive typography.
- Asymmetric editorial compositions.
- Wide photographic layouts.
- Intentional whitespace without excessive empty areas.
- Selected sticky storytelling.
- Rich visual hierarchy.

### Tablet

- Adapt desktop compositions intelligently.
- Reduce unnecessary column complexity.
- Preserve typography hierarchy.
- Simplify complex sticky interactions.
- Maintain comfortable reading widths.

### Mobile

Mobile is not a compressed desktop layout.

Prioritise:

- Clear visual hierarchy.
- Minimal side padding.
- Large but controlled typography.
- Shorter text previews.
- Image-led storytelling.
- Horizontal sliders where they improve content navigation.
- Progressive disclosure for secondary details.
- Comfortable touch targets.
- Natural vertical scrolling.

Avoid turning every desktop column into a long vertical stack.

Do not hide important information simply to shorten the mobile experience.

### Responsive system (as built)

- **Base sizes** use `clamp()` tokens in `globals.css`: `type-*`, `--page-gutter` (includes safe-area insets) and `--section-pad` (follows width and height).
- **Above 1920 × 1080** the root font size grows with the smaller of width and height, so everything in `rem` keeps its proportions up to 4K. Use `rem`, not `px`, for new sizes; keep the content width at `100rem`.
- **Composition variants:** `split:` (two columns: 40rem up, and landscape phones) and `wide:` (landscape screens from 35rem). Use them where the layout depends on shape; use `md:`/`lg:` for the rest.
- **One section, one screen:** heights come from `100svh - var(--header-height)` with a readable minimum. The timeline, the card stack and text-heavy sections on phones run longer; do not shrink text to prevent it.

### Responsive QA viewports

Test at representative widths:

| Device category | Viewport |
|---|---:|
| Small mobile | 320px |
| Standard mobile | 375px |
| Large mobile | 430px |
| Tablet portrait | 768px |
| Tablet landscape | 1024px |
| Laptop | 1280px |
| Desktop | 1440px |
| Large desktop | 1920px |

Also test intermediate widths to identify awkward wrapping, overflow and layout transitions.

---

## 8. Image and Media Implementation

Photography is a central part of the editorial experience.

### Image requirements

- Use authentic and approved photographs.
- Use Next Image for appropriate image optimisation.
- Define image dimensions or aspect ratios.
- Use responsive image sizing.
- Apply suitable object positioning.
- Preserve image quality and context.
- Avoid unnecessary image downloads.
- Lazy-load below-the-fold images.
- Prioritise the actual hero image where appropriate.

### Asset organisation

```text
public/
└── images/
    ├── profile/
    ├── biography/
    ├── career/
    ├── leadership/
    ├── regional/
    ├── public-life/
    └── personal/
```

Use descriptive filenames.

Example:

`jajpur-public-engagement-2024.jpg`

Do not use fabricated filenames or assume that a photograph exists.

### Media permissions

Only approved assets should be published.

Every relevant image must have appropriate attribution and usage permission.

Do not generate synthetic photographs depicting the subject or fabricate historical events.

---

## 9. Motion Implementation Standards

Motion must follow the approved calm immersive editorial system.

### General rules

- Animate primarily opacity and transform.
- Prefer CSS transitions for simple interactions.
- Use Intersection Observer for straightforward reveal triggers when necessary.
- Avoid unnecessary scroll listeners.
- Avoid excessive JavaScript animation loops.
- Avoid continuous decorative movement.
- Avoid large layout shifts during animation.

### Scroll behaviour

- Trigger reveals when content enters a reasonable viewport threshold.
- Animate once for ordinary editorial reveals.
- Keep final content visible.
- Avoid nested scroll containers.
- Avoid aggressive parallax.

### Sticky sections

Use sticky storytelling selectively.

Requirements:

- Limited to appropriate desktop sections.
- Maintain clear narrative progression.
- Release naturally at section boundaries.
- Avoid trapping visitors in extended scroll experiences.
- Simplify or disable complex sticky behaviour on mobile.

### Reduced motion

Respect `prefers-reduced-motion`.

When reduced motion is enabled:

- Remove unnecessary movement.
- Disable parallax.
- Simplify scroll-linked animation.
- Keep content immediately accessible.
- Preserve functionality.

---

## 10. Performance Requirements

Performance is a core implementation requirement.

### Targets

| Metric | Target |
|---|---:|
| Lighthouse Performance | 90+ |
| Lighthouse Accessibility | 95+ |
| Lighthouse Best Practices | 95+ |
| Lighthouse SEO | 95+ |
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200 milliseconds |
| CLS | ≤ 0.1 |

These are project targets, not guaranteed outcomes. Measure using representative production builds and realistic devices and network conditions.

### Optimisation requirements

- Use Server Components by default.
- Minimise JavaScript shipped to the browser.
- Optimise image dimensions and formats.
- Avoid unnecessary dependencies.
- Avoid oversized animation libraries where native CSS is sufficient.
- Lazy-load non-critical media.
- Prevent layout shifts.
- Use font optimisation.
- Avoid unnecessary third-party scripts.
- Keep DOM structures reasonably simple.

### Performance anti-patterns

Do not:

- Load every image immediately.
- Use autoplaying video backgrounds unnecessarily.
- Add heavy 3D effects without a clear editorial purpose.
- Introduce large dependencies for minor transitions.
- Run continuous animation loops.
- Use excessive blur and backdrop filters.
- Add unnecessary client-side state.
- Duplicate complete desktop and mobile implementations.

---

## 11. Accessibility Requirements

The website must be comfortable and usable for visitors of different ages and technical abilities.

### Semantic structure

Use:

- Header.
- Navigation.
- Main.
- Section.
- Article where appropriate.
- Figure and figcaption.
- Footer.

Maintain a logical heading hierarchy.

### Keyboard accessibility

- All navigation must be keyboard accessible.
- Interactive elements must have visible focus states.
- Dialogs and lightboxes must support keyboard navigation.
- Escape must close appropriate overlays.
- Focus must be managed correctly.
- Sliders must have accessible controls.

### Readability

- Maintain sufficient contrast.
- Avoid excessively small text.
- Use readable paragraph widths.
- Maintain comfortable line heights.
- Do not communicate meaning through colour alone.
- Ensure touch targets are comfortable on mobile.

### Screen readers

- Provide meaningful image alt text.
- Label controls correctly.
- Avoid unnecessary ARIA attributes when semantic HTML is sufficient.
- Ensure dynamic content remains understandable.

---

## 12. SEO and Metadata Implementation

Implement search-engine foundations without compromising the editorial experience.

### Required metadata

- Page title.
- Meta description.
- Canonical URL.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Twitter/X card metadata.
- Appropriate indexing directives.

### Structured data

Use appropriate Schema.org structured data.

Potential types:

- `Person`
- `WebSite`
- `BreadcrumbList` only if the actual navigation structure warrants it.

Use factual, verifiable information only.

Do not invent professional credentials, awards, affiliations or designations.

### Technical SEO

- Generate a sitemap.
- Configure robots.txt.
- Use descriptive image alt text.
- Maintain meaningful section IDs.
- Ensure mobile usability.
- Avoid duplicate metadata.
- Use descriptive URLs if additional pages are introduced later.

The initial site should remain a single-page experience.

---

## 13. Content and Editorial Quality Control

Content accuracy is as important as technical quality.

Before publishing:

- Confirm names and spellings.
- Verify education information.
- Confirm election history.
- Verify official designations.
- Confirm ministerial portfolios.
- Verify appointment dates.
- Check the accuracy of career statistics.
- Confirm public contribution claims.
- Verify event dates and locations.
- Confirm photograph permissions.
- Review external media references.

### Editorial tone

The website should communicate:

- Professionalism.
- Public service.
- Regional connection.
- Leadership experience.
- Personal identity.

Avoid:

- Political slogans.
- Unsupported achievements.
- Exaggerated claims.
- Aggressive promotional language.
- Unverified superlatives.
- Misleading comparisons.
- Partisan attacks.

Maintain a neutral, dignified and credible editorial voice.

---

## 14. Testing and Quality Assurance

### Functional testing

Verify:

- Navigation links.
- Section scrolling.
- Mobile menu.
- Language switching.
- Horizontal sliders.
- Image lightbox.
- External links.
- Contact actions.
- Keyboard interactions.

### Responsive testing

Verify:

- No horizontal overflow.
- No clipped content.
- No broken image crops.
- No overlapping typography.
- No inaccessible mobile controls.
- No awkward section transitions.
- No excessive mobile text stacking.

### Accessibility testing

Use automated checks and manual keyboard testing.

Review:

- Colour contrast.
- Heading hierarchy.
- Focus states.
- Screen reader labels.
- Image alternatives.
- Reduced motion.
- Slider controls.

### Performance testing

Run Lighthouse against the production build.

Review:

- Largest Contentful Paint.
- Interaction to Next Paint.
- Cumulative Layout Shift.
- JavaScript bundle size.
- Image optimisation.
- Font loading.
- Third-party scripts.

### Build validation

Run the repository's actual configured commands for:

- TypeScript checking.
- ESLint.
- Production build.
- Relevant automated tests.

Do not claim that a check passed if it was not executed successfully.

---

## 15. Deployment and Environment

The initial website should follow the approved static-first deployment architecture.

### Deployment platform

Vercel.

### Deployment requirements

- Production build must complete successfully.
- Environment variables must be documented.
- No private credentials may be committed.
- Images and static assets must resolve correctly.
- Metadata must use the production domain.
- Canonical URLs must be configured correctly.
- Sitemap and robots.txt must be available.
- Production navigation and interactions must be tested.

Do not introduce backend services, databases or authentication without an approved requirement.

---

## 16. Documentation Maintenance

Implementation must remain aligned with the project documentation.

Whenever an implementation changes an approved architectural, visual or interaction decision:

1. Identify the affected documentation.
2. Update the relevant document.
3. Record the reason for the change.
4. Ensure implementation and documentation agree.
5. Avoid creating contradictory specifications.

If a new dependency or major architectural pattern is introduced, document its purpose.

Keep documentation concise, accurate and actionable.

---

### Skeleton implementation notes

Recorded when the homepage skeleton was built. Section order matches the approved architecture.

- **Placeholders:** a record with `isPlaceholder: true` holds bracketed copy and makes no claim. To publish real content, replace the copy, add its `sourceIds`, set `verificationStatus` to `verified` and remove the flag. `selectDisplayable` keeps every other status off the page, and `npm test` checks these rules.
- **Photographs:** set `src`, `alt` and `usagePermission: "approved"` in `src/content/media/assets.ts`. `MediaFrame` then replaces the labelled frame with the image.
- **Navigation:** `src/content/sections.ts` is the only list of sections. The desktop bar shows seven links. `SectionMenu` serves as both the mobile menu and the full desktop index, so there is no separate `MobileNavigation`.
- **Leadership timeline:** vertical at every width, rather than the horizontal track in `content-architecture.md`. From `lg` a sticky year index (`TimelineProgress`) follows the scroll; below that each entry has an inline rail. It runs to eight steps, more than the two to four `interaction-motion.md` suggests, because the page scrolls normally and nothing is locked.
- **Administrative Experience:** shows `client_provided` records, an exception to `content-model.md` §22 made for the client's supplied wording. Confirm each against a source and mark it `verified` before launch. Every other section still publishes verified records only.
- **Administrative accordion:** React Bits `AccordionGallery` (GSAP), five roles, with the introduction above it; stacked below 768px. The caption was extended for year, designation and description.
- **Leadership beyond the legislature:** `LeadershipCarousel`, a scroll-snap carousel with no library: native touch and trackpad, plus icon arrows at the slider edges, dots, arrow keys and mouse drag. No autoplay. The heading is vertical from `lg` up.
- **Rooted in Odisha:** a compact white band: one row from `lg`, heading above three columns on tablet, rows on phones. Typography and Phosphor icons only (`MapPin`, `Bank` for landmark, `Stack` for layers); no images. It shows `client_provided` copy.
- **Closing & contact (`#closing-contact`):** quotation and contact in 13:7 columns on white, the same as Rooted in Odisha, and together with it fills at least one screen below the navigation. The quotation is upright throughout. Only the channels in `content/profile/contact.ts` are shown.
- **Section photographs:** files in `src/assets/Images` are imported in `content/media/photographs.ts`, keyed by media asset ID; alt text, credit and focal point stay in `assets.ts`. A card without an entry there keeps its placeholder (currently the 2017 portfolio). The substation, office building, health camp and ruins are contextual, not records of his participation.
- **Preloader:** `Preloader.tsx` in the root layout, driven by an inline script that sets `data-preloader` on `<html>` during parsing. It shows on every full load and never on section navigation. It waits for fonts and the hero images, for at least 2.1s, and always leaves within 6s. Without JavaScript it never appears. If the headline changes, update `--fit` and `--lines` in `Preloader.css`.
- **Public contributions:** React Bits `ScrollStack` in page-scroll mode, pinned 5rem down, on the site's content edges. `smoothScroll={false}` keeps the page on native scrolling; its default would damp the wheel across the whole page. It shows `client_provided` records, the same exception as Administrative Experience.
- **Small text colour:** muted grey `#737B74` falls below WCAG AA contrast on the page background, so captions and metadata use muted green `#586B5D`.
- **Types:** the entities share one file, `src/types/content.ts`, and include only the fields in use.

---

### Hero notes

- Images are imported from `src/assets/Images/hero-section/`, not through the media registry.
- Copy lives in `heroCopy` in `src/content/profile/profile.ts`.
- The name is deliberately larger than the 104px H1 in `design.md`, and the text is right-aligned.
- Light page-colour gradients sit over the background and the bottom of the portrait (client request).
- Portrait and background are positioned together so the cutout covers the same person in the photograph. Re-check this if either image changes.
- Entrance motion is CSS only (the `enter` utility), applied when the visitor has no reduced-motion preference.

## 17. Final Acceptance Checklist

### Visual quality

- [ ] Approved typography implemented.
- [ ] Approved colour system implemented.
- [ ] Editorial visual identity preserved.
- [ ] Large desktop composition achieved.
- [ ] Minimal side padding maintained.
- [ ] No generic dashboard appearance.
- [ ] No excessive decorative UI elements.
- [ ] Authentic photography used.

### Content

- [ ] All sections follow the approved content architecture.
- [ ] Content is separated from UI components.
- [ ] Sources are traceable.
- [ ] Unverified claims are excluded.
- [ ] Historical positions are accurately represented.
- [ ] English and Odia structures are supported.
- [ ] Image permissions are checked.

### Responsive behaviour

- [ ] Small mobile tested.
- [ ] Standard mobile tested.
- [ ] Tablet tested.
- [ ] Laptop tested.
- [ ] Desktop tested.
- [ ] Large desktop tested.
- [ ] No unintended horizontal overflow.
- [ ] Mobile content hierarchy remains clear.

### Motion

- [ ] Text reveals work correctly.
- [ ] Image transitions work correctly.
- [ ] Sticky sections release naturally.
- [ ] Sliders work with touch and keyboard.
- [ ] Button interactions are consistent.
- [ ] Reduced-motion preferences are respected.

### Technical quality

- [ ] TypeScript checks pass.
- [ ] Lint checks pass.
- [ ] Production build succeeds.
- [ ] No critical console errors.
- [ ] Images are optimised.
- [ ] Unnecessary client-side JavaScript is avoided.
- [ ] SEO metadata is implemented.
- [ ] Accessibility checks are completed.
- [ ] Performance targets are evaluated.

---

## 18. Final Development Principle

The website must feel like a carefully art-directed editorial publication rather than a collection of standard website sections.

Its identity should emerge from:

- Strong typography.
- Intentional composition.
- Authentic photography.
- Meaningful storytelling.
- Restrained motion.
- Consistent visual language.
- Reliable technical execution.

The implementation must prioritise quality over the number of effects, usability over visual experimentation, and factual credibility over promotional presentation.

**Final objective: Build a premium, immersive and timeless public profile website that feels distinctive on desktop, intuitive on mobile, comfortable for every visitor and technically lightweight underneath.**
