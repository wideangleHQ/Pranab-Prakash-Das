# Architecture — Pranab Prakash Das
## Modern Editorial Website Architecture

**Project:** Pranab Prakash Das — Personal Profile Website  
**Architecture:** Static-First Next.js App Router  
**Rendering Strategy:** Server-First · Selective Client-Side Interaction  
**Design Philosophy:** Premium Editorial · Lightweight · Responsive · Performance-First  
**Experience Target:** Awwwards-Inspired Editorial Quality

---

# 1. Architecture Vision

## 1.1 Objective

Build a modern, high-performance, single-page editorial website using Next.js.

The website should combine:

- Premium editorial visual design.
- Large-scale typography and photography.
- Smooth, purposeful interactions.
- Responsive layouts across all device sizes.
- Lightweight and reusable components.
- Excellent Core Web Vitals.
- Search-engine-friendly content.
- Maintainable project architecture.

The implementation must prioritise performance and simplicity without compromising visual quality.

## 1.2 Core Architectural Principles

1. **Server First:** Use React Server Components by default.
2. **Static First:** Prefer pre-rendered content wherever possible.
3. **Client Interaction Only When Needed:** Hydrate only components requiring interaction.
4. **Component Discipline:** Build reusable components around actual editorial requirements.
5. **Selective Libraries:** Use different UI libraries only when they provide a meaningful advantage.
6. **Mobile Performance:** Optimise for smartphones and slower networks.
7. **Progressive Enhancement:** The website should remain useful even when animations or JavaScript interactions are unavailable.
8. **Content Separation:** Keep biographical information and editorial content separate from presentation logic.
9. **Minimal Dependencies:** Every dependency must justify its bundle size and maintenance cost.
10. **Maintainability:** Keep the architecture understandable for future developers.

---

# 2. Technology Stack

Use the latest stable, mutually compatible releases when implementation begins. Pin dependencies and commit the lockfile.

| Layer | Technology | Responsibility |
|---|---|---|
| Framework | Next.js | Application framework |
| UI Library | React | Component architecture |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Utility-first styling |
| UI Primitives | shadcn/ui + Radix UI where needed | Accessible interaction primitives |
| Editorial Effects | React Bits | Selective visual enhancements |
| Icons | Phosphor Icons | Consistent iconography |
| Animation | Motion for React | Purposeful transitions |
| Forms | React Hook Form, only if needed | Form handling |
| Validation | Zod, only if needed | Runtime validation |
| Image Handling | Next.js Image | Responsive image optimisation |
| Deployment | Vercel | Hosting and deployment |
| Version Control | Git + GitHub | Source management |

Do not install every library listed automatically.

Only introduce a dependency when a real implementation requirement justifies it.

---

# 3. Next.js Application Architecture

## 3.1 App Router

Use the Next.js App Router.

Prefer:

- Server Components for static content and page composition.
- Server-side metadata and SEO configuration.
- Static generation for the main profile website.
- Client Components for interactive experiences.
- Native browser APIs for simple interactions where appropriate.

Avoid turning the entire page into a Client Component.

## 3.2 Rendering Strategy

The website is predominantly informational and editorial.

Therefore, use static rendering wherever possible.

| Content | Rendering |
|---|---|
| Main profile page | Static generation |
| Biography | Static |
| Career timeline | Static |
| Public contributions | Static |
| Leadership information | Static |
| Photography gallery | Static assets with lazy loading |
| Navigation interaction | Client-side where required |
| Horizontal sliders | Client-side where required |
| Gallery lightbox | Client-side |
| Motion effects | Client-side, selectively |
| SEO metadata | Server-side |

Do not introduce server rendering, API routes or database queries for content that can be served as static data.

## 3.3 Server and Client Component Boundaries

Server Components should own:

- Page composition.
- Editorial content.
- Static section layouts.
- Metadata.
- Image and text presentation.
- Content retrieval from local data files.

Client Components should own:

- Interactive navigation.
- Mobile menus.
- Horizontal sliders requiring custom controls.
- Image lightboxes.
- Scroll-triggered interactions.
- Small interactive visual experiences.

Keep client component boundaries as low in the component tree as practical.

Avoid passing large unnecessary objects into Client Components.

---

# 4. Project Structure

Use a modular and feature-oriented folder structure.

Recommended structure:

```text
pranab-prakash-das/
│
├── public/
│   ├── images/
│   │   ├── portraits/
│   │   ├── career/
│   │   ├── public-engagements/
│   │   ├── jajpur/
│   │   ├── heritage/
│   │   └── gallery/
│   │
│   ├── fonts/
│   ├── icons/
│   └── favicon/
│
├── src/
│   │
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── not-found.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MobileNavigation.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── BeyondPositionSection.tsx
│   │   │   ├── EarlyLifeSection.tsx
│   │   │   ├── CareerAtGlanceSection.tsx
│   │   │   ├── LeadershipJourneySection.tsx
│   │   │   ├── MinisterialExperienceSection.tsx
│   │   │   ├── ContributionsSection.tsx
│   │   │   ├── OrganisationalLeadershipSection.tsx
│   │   │   ├── OdishaRootsSection.tsx
│   │   │   ├── PublicEngagementsSection.tsx
│   │   │   ├── PersonalInterestsSection.tsx
│   │   │   └── ClosingSection.tsx
│   │   │
│   │   ├── editorial/
│   │   │   ├── EditorialHeading.tsx
│   │   │   ├── ImageStory.tsx
│   │   │   ├── QuoteBlock.tsx
│   │   │   ├── NumberHighlight.tsx
│   │   │   ├── Timeline.tsx
│   │   │   ├── HorizontalStorySlider.tsx
│   │   │   └── ImageGallery.tsx
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Container.tsx
│   │   │   ├── Divider.tsx
│   │   │   └── SectionLabel.tsx
│   │   │
│   │   └── motion/
│   │       ├── Reveal.tsx
│   │       ├── ImageReveal.tsx
│   │       └── MotionProvider.tsx
│   │
│   ├── content/
│   │   ├── profile.ts
│   │   ├── biography.ts
│   │   ├── career.ts
│   │   ├── contributions.ts
│   │   ├── leadership.ts
│   │   ├── engagements.ts
│   │   └── gallery.ts
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── constants.ts
│   │   └── metadata.ts
│   │
│   ├── hooks/
│   │   ├── useMediaQuery.ts
│   │   └── useReducedMotion.ts
│   │
│   └── types/
│       ├── profile.ts
│       ├── career.ts
│       └── gallery.ts
│
├── docs/
│   ├── design.md
│   └── architecture.md
│
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

This is the intended organisation, not a requirement to create every file immediately.

Only create files when they serve an implemented feature.

---

# 5. Editorial Component Architecture

## 5.1 Component Philosophy

The website should not be built using generic UI blocks repeated throughout the page.

Create components based on editorial behaviour and presentation.

Examples:

- An editorial heading component should support different alignment and width variations.
- An image-story component should support asymmetric image and text compositions.
- A timeline component should support both desktop and mobile presentation.
- A horizontal slider should support different content collections without duplicating its interaction logic.
- A gallery component should handle image presentation and accessible lightbox interaction.

Components should be reusable without becoming excessively abstract.

## 5.2 Component Composition

Use three broad component levels.

### Level 1 — Layout Components

- Header.
- Footer.
- Main container.
- Section wrapper.
- Navigation.

### Level 2 — Editorial Components

- Hero compositions.
- Image and text stories.
- Timelines.
- Editorial number highlights.
- Quote compositions.
- Galleries.
- Horizontal sliders.

### Level 3 — UI Primitives

- Buttons.
- Links.
- Dividers.
- Navigation controls.
- Small labels.
- Accessible dialog primitives.

Avoid creating components for trivial one-use markup unless there is a clear maintainability benefit.

---

# 6. UI Library Strategy

## 6.1 shadcn/ui

Use shadcn/ui selectively.

Appropriate use cases:

- Accessible dialogs.
- Sheet and mobile menu primitives.
- Popovers.
- Accessible navigation interactions.
- Form elements if forms are introduced.
- Other complex interaction primitives.

Do not use default shadcn styling without adapting it to the established design system.

All imported components must follow:

- `design.md` colours.
- Typography rules.
- Border and radius tokens.
- Spacing rules.
- Responsive behaviour.

The visual result must feel custom-designed rather than like a standard shadcn website.

## 6.2 React Bits

React Bits may be used for selected editorial interactions.

Potential use cases:

- Refined text reveal.
- Image reveal.
- Subtle cursor interactions on suitable desktop sections.
- Selected typography animations.
- Carefully controlled visual transitions.

Strict rules:

- Do not import an entire collection of effects.
- Do not use heavy effects simply because they look impressive in a demo.
- Avoid effects that cause mobile performance issues.
- Avoid continuous animation without a clear purpose.
- Avoid WebGL or canvas-heavy effects unless there is a specific visual requirement and measurable performance budget.
- Verify keyboard access and reduced-motion behaviour.

## 6.3 Motion for React

Use Motion for React only where native CSS transitions are insufficient.

Suitable interactions:

- Section reveal.
- Image transitions.
- Small entrance effects.
- Gallery transitions.
- Navigation transitions.

Prefer CSS for:

- Button hover.
- Simple colour transitions.
- Basic transforms.
- Underline effects.
- Small decorative transitions.

Do not use multiple animation engines for the same interaction.

## 6.4 Library Selection Rule

Before introducing any component from an external library, evaluate:

1. Does it provide a real visual or functional advantage?
2. Can the effect be implemented more efficiently with CSS?
3. Does it increase the client JavaScript bundle?
4. Does it work on mobile?
5. Does it support keyboard interaction?
6. Does it respect reduced-motion preferences?
7. Can it be styled to match the website's identity?

If the answer does not justify the dependency, do not use it.

---

# 7. Responsive Interaction Architecture

## 7.1 Device-Specific Composition

The same content can have different visual compositions across devices.

Desktop:

- Large editorial layouts.
- Asymmetrical compositions.
- Horizontal image and text relationships.
- Wide photography.
- Large typography.
- Selective scroll-based storytelling.

Mobile:

- Compact introductory content.
- Image-led visual hierarchy.
- Horizontal sliders for suitable collections.
- Concise descriptions.
- Progressive disclosure.
- Touch-friendly interactions.

Avoid duplicating entire sections solely to produce separate desktop and mobile layouts unless the composition genuinely requires it.

Prefer responsive CSS and shared content structures.

## 7.2 Horizontal Sliders

Slider implementation must be lightweight.

Preferred approach:

- Native CSS overflow scrolling where suitable.
- CSS scroll snapping.
- Minimal custom JavaScript.
- Optional small interaction layer for navigation controls.
- Touch-native movement.
- Accessible buttons.
- Proper focus behaviour.

Do not introduce a large carousel library for a simple horizontal content track.

Use a dedicated carousel dependency only if complex requirements justify it.

## 7.3 Scroll-Based Effects

Use Intersection Observer or lightweight library support for:

- Triggering section reveals.
- Lazy interaction activation.
- Subtle animation entry.

Avoid continuous scroll listeners where an observer is sufficient.

Do not allow animation logic to block scrolling or content rendering.

---

# 8. Content Architecture

## 8.1 Content Separation

Biographical information should remain separate from JSX.

Store editorial content in structured TypeScript data modules initially.

This allows content updates without changing component presentation.

## 8.2 Data Structure

Use typed content models.

Example:

```ts
export interface CareerMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  source?: string;
}
```

Example content:

```ts
export const careerMilestones: CareerMilestone[] = [
  {
    id: "assembly-2009",
    year: "2009",
    title: "Elected from Jajpur",
    description: "Elected to the Odisha Legislative Assembly.",
    image: "/images/career/assembly.jpg",
    imageAlt: "Verified photograph of the relevant public event",
  },
];
```

These examples demonstrate the schema only. Every published statement and image must be independently verified.

## 8.3 Content Rules

- Keep content structured and reusable.
- Avoid hardcoding long paragraphs directly inside presentation components.
- Use unique IDs for collections.
- Keep image paths centralised in content data.
- Preserve source and verification information in editorial records.
- Do not display unpublished or unverified facts.
- Avoid fabricating quotations, dates or achievements.

## 8.4 CMS Decision

Do not introduce a CMS in the initial implementation unless the client requires frequent independent content updates.

The initial website can use structured local content modules.

If future editorial management becomes necessary, introduce a CMS through a separate content-access layer without rewriting the presentation components.

---

# 9. Image & Asset Architecture

## 9.1 Image Delivery

Use Next.js Image for appropriate image optimisation.

Requirements:

- Responsive image sizes.
- Correct aspect ratios.
- AVIF/WebP delivery where supported.
- Explicit image dimensions or aspect ratios.
- Appropriate loading priorities.
- Lazy loading below the fold.
- Descriptive alt text.

## 9.2 Image Loading Strategy

| Asset | Loading |
|---|---|
| Main hero image | Prioritised |
| First visible editorial image | High priority when justified |
| Below-the-fold images | Lazy |
| Gallery images | Lazy |
| Lightbox high-resolution asset | Load when needed |
| Decorative assets | Optimised and non-blocking |

Do not preload every image.

## 9.3 Asset Organisation

Maintain descriptive asset names.

Examples:

```text
bobby-das-official-portrait.webp
jajpur-public-engagement-01.webp
odisha-legislative-assembly.webp
biraja-temple-jajpur.webp
```

Keep source attribution and licensing information in the project's asset records.

---

# 10. Animation & Performance Architecture

## 10.1 Animation Principles

The website should feel refined and dynamic without requiring constant animation.

Use:

- Transform.
- Opacity.
- CSS transitions.
- Intersection Observer.
- Limited Motion for React interactions.

Avoid unnecessary animation of layout properties.

## 10.2 Performance Requirements

Target:

- Lighthouse Performance: 90+ on representative production tests.
- Lighthouse Accessibility: 95+.
- Lighthouse Best Practices: 95+.
- Lighthouse SEO: 95+.

These are targets, not guarantees.

Test on representative mobile devices and network conditions.

Core Web Vitals targets at the 75th percentile:

| Metric | Target |
|---|---:|
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200ms |
| CLS | ≤ 0.1 |

## 10.3 JavaScript Budget

- Keep the initial client JavaScript payload minimal.
- Avoid hydrating static editorial sections.
- Lazy-load non-critical interactive experiences.
- Avoid unnecessary state management libraries.
- Avoid global client-side providers without a demonstrated need.
- Use native browser functionality where practical.

Do not add a state-management library for a primarily static website.

---

# 11. SEO & Metadata Architecture

Use Next.js Metadata API.

Implement:

- Page title.
- Meta description.
- Canonical URL.
- Open Graph metadata.
- Social sharing image.
- Twitter/X card metadata.
- Favicon and relevant site icons.
- Sitemap.
- Robots configuration.

Use meaningful heading hierarchy and semantic HTML.

Structured data should only represent facts supported by reliable sources.

Potential schema types, depending on verified content:

- Person.
- WebSite.
- BreadcrumbList only if actual breadcrumb navigation exists.

Do not invent job titles, affiliations or credentials through structured data.

---

# 12. Accessibility Architecture

Implement accessibility from the component level.

Requirements:

- Semantic HTML.
- Proper heading order.
- Keyboard-accessible navigation.
- Accessible dialogs and lightboxes.
- Descriptive link labels.
- Accessible carousel controls.
- Focus management.
- Visible focus states.
- Reduced-motion support.
- Image alt text.
- Adequate colour contrast.

Do not make important information accessible only through hover.

---

# 13. Security & Privacy

The website is primarily informational.

Therefore, avoid unnecessary backend infrastructure and collection of personal data.

Requirements:

- No unnecessary user-data collection.
- No exposed secrets in client-side code.
- Use environment variables for any future private integrations.
- Validate and sanitise any future user-submitted data.
- Restrict external embeds to trusted sources.
- Review third-party scripts before inclusion.
- Avoid unnecessary tracking scripts.
- Provide appropriate privacy disclosures if analytics or forms are introduced.

Do not create authentication, database or API infrastructure without an actual requirement.

---

# 14. Deployment & Build Architecture

## 14.1 Deployment

Recommended hosting: Vercel.

Use production builds and environment-specific configuration.

## 14.2 Build Requirements

- TypeScript checks.
- ESLint checks.
- Production build validation.
- Broken-link checks.
- Image optimisation verification.
- Responsive layout testing.
- Accessibility testing.

## 14.3 Environment Management

Maintain `.env.example` only when environment variables are actually needed.

Never commit secrets.

## 14.4 CI/CD

Use GitHub integration with automated deployment.

Suggested pipeline:

1. Install dependencies using the committed lockfile.
2. Run lint checks.
3. Run TypeScript checks.
4. Run production build.
5. Deploy preview for review.
6. Deploy production after approval.

---

# 15. Testing Strategy

## 15.1 Responsive Testing

Test at minimum:

- 320px.
- 360px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

Also test landscape orientation and browser zoom.

## 15.2 Browser Testing

Validate on:

- Chrome.
- Safari.
- Firefox.
- Edge.
- Android browsers.
- iOS Safari.

## 15.3 Interaction Testing

Verify:

- Navigation.
- Mobile menu.
- Horizontal sliders.
- Gallery.
- Lightbox.
- Keyboard controls.
- Reduced motion.
- External links.

## 15.4 Performance Testing

Use:

- Lighthouse.
- Chrome DevTools.
- Web Vitals.
- Real-device testing where available.

Do not rely solely on desktop Lighthouse results.

---

# 16. Architectural Anti-Patterns

Strictly avoid:

1. Making the entire application a Client Component.
2. Installing multiple libraries for the same functionality.
3. Importing large animation libraries for simple transitions.
4. Using WebGL or 3D effects without a clear requirement.
5. Adding unnecessary backend infrastructure.
6. Building a CMS without an editorial-management requirement.
7. Using global state for static content.
8. Loading every gallery image immediately.
9. Repeating complex component markup.
10. Creating excessive component abstractions.
11. Duplicating desktop and mobile content unnecessarily.
12. Building complex carousels when native scroll snapping is sufficient.
13. Using third-party scripts without performance review.
14. Allowing external component-library defaults to dictate the visual identity.
15. Introducing dependencies without checking their maintenance status and compatibility.

---

# 17. Definition of Done

The architecture is considered correctly implemented when:

- [ ] Next.js App Router is used.
- [ ] TypeScript is enabled.
- [ ] Static-first rendering is implemented.
- [ ] Server Components are the default.
- [ ] Client Components are limited to interactive functionality.
- [ ] Editorial content is separated from presentation.
- [ ] Reusable editorial components are implemented.
- [ ] UI libraries are selectively integrated.
- [ ] Mobile-first responsive behaviour is verified.
- [ ] Horizontal sliders are lightweight and accessible.
- [ ] Images are optimised.
- [ ] Fonts are efficiently loaded.
- [ ] SEO metadata is implemented.
- [ ] Accessibility requirements are tested.
- [ ] Core Web Vitals targets are measured.
- [ ] Production build succeeds.
- [ ] No unnecessary backend or CMS infrastructure is introduced.

---

# 18. Final Architectural Direction

The website should be built as a lightweight, static-first Next.js editorial experience.

Its sophistication should come from:

- Exceptional typography.
- Intentional composition.
- High-quality authentic photography.
- Carefully designed editorial components.
- Purposeful interactions.
- Responsive storytelling.
- Efficient rendering.

**The guiding principle:**

Build a visually ambitious editorial experience using a technically uncomplicated architecture.

The website should look and feel premium without becoming heavy, complicated or device-dependent.
