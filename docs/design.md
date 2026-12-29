# Design System — Pranab Prakash Das
## Personal Profile & Public Life Website

**Document:** `design.md`  
**Project:** Pranab Prakash Das — Personal Profile Website  
**Design Direction:** Contemporary Editorial × Public Leadership × Odisha Identity  
**Design Approach:** Mobile First · Desktop Editorial · Photography Led

---

# 1. Design Vision

## 1.1 Core Design Concept

The website should present Pranab Prakash Das through a premium editorial experience that documents his public life, political journey, responsibilities, contributions and personal connection with Odisha.

The visual identity should reflect his long association with the Biju Janata Dal (BJD), using a green-led palette while maintaining the character of an independent personal profile.

The design should feel like a combination of:

- A premium editorial publication.
- A contemporary public-leadership profile.
- A photography-led biographical experience.
- A refined institutional archive.

It must not resemble a conventional political campaign website, government portal or generic corporate portfolio.

## 1.2 Design Principles

1. **Editorial over Corporate:** Strong typography, intentional compositions and storytelling instead of generic component grids.
2. **Photography over Decoration:** Authentic photographs should carry much of the visual narrative.
3. **Large Typography:** Use expressive, oversized headlines and clear typographic hierarchy.
4. **Minimal Side Padding:** Make efficient use of available viewport width, particularly on desktop.
5. **Mobile-First Composition:** Design the mobile experience independently, not as a scaled-down desktop layout.
6. **Content with Purpose:** Every section must communicate something meaningful.
7. **Restrained Party Identity:** Use the BJD-associated green palette without turning the entire website into campaign material.
8. **Timelessness:** Avoid short-lived design trends and decorative effects that will age quickly.

---

# 2. Colour System

## 2.1 Primary Palette

The website will use a pale-green foundation with deep-green typography and carefully selected neutral surfaces.

| Token | Hex | Purpose |
|---|---|---|
| Primary Background | `#F3F5F1` | Main website background |
| Primary Green | `#087A35` | Primary brand-associated accent |
| Deep Green | `#173D29` | Major headings and important text |
| Charcoal | `#252B26` | Body text and secondary headings |
| Pure White | `#FFFFFF` | Card and content surfaces |
| Pale Green | `#DCE9DE` | Highlight surfaces |
| Muted Green | `#586B5D` | Supporting text and secondary elements |
| Muted Grey | `#737B74` | Captions and metadata |
| Border | `#D6DED6` | Dividers and subtle outlines |
| Dark Surface | `#17251C` | Selected dark editorial sections |

## 2.2 Colour Usage

**Primary background**

- Pale green should form the continuous visual foundation.
- Avoid switching between too many unrelated background colours.
- White sections and cards should provide contrast rather than dominate the page.

**Deep green**

- Main section headings.
- Important editorial statements.
- Selected navigation states.
- Primary interactive elements.

**Charcoal**

- Paragraphs.
- Supporting content.
- Navigation labels.
- Secondary headings.

**Primary green**

- Links and understated interactive accents.
- Small graphic details.
- Selected borders and button states.
- Timeline markers and important visual references.

## 2.3 Colour Distribution

Suggested visual distribution:

- 50–60% pale green and related light backgrounds.
- 15–20% white and neutral surfaces.
- 10–15% authentic photography.
- 8–12% deep green and charcoal.
- 3–5% stronger green accents.

These are composition guidelines, not rigid restrictions.

## 2.4 Colour Restrictions

Avoid:

- Bright neon greens.
- Unnecessary gradients.
- Purple-blue gradient combinations.
- Excessive green backgrounds across every section.
- Multiple competing accent colours.
- Glowing or luminous interactive elements.

---

# 3. Typography System

## 3.1 Primary Font Pairing

### Display Typeface — Instrument Serif

Used for:

- Hero headlines.
- Major section headings.
- Editorial statements.
- Large numerical highlights.
- Selected quotations.
- Prominent timeline headings.

Reference: https://fonts.google.com/specimen/Instrument+Serif

### Supporting Typeface — Instrument Sans

Used for:

- Navigation.
- Paragraphs.
- Descriptions.
- Buttons.
- Captions.
- Metadata.
- Timeline supporting information.
- Interactive elements.

Reference: https://fonts.google.com/specimen/Instrument+Sans

### Odia Typeface — Noto Sans Oriya

Use for native Odia-language content where required.

Ensure proper rendering, line wrapping and fallback behaviour.

## 3.2 Typography Hierarchy

| Element | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Hero H1 | 104px | 76px | 52px |
| Section H2 | 68px | 54px | 40px |
| Section H3 | 44px | 36px | 30px |
| Card H4 | 30px | 27px | 24px |
| Lead Paragraph | 21px | 19px | 17px |
| Body Paragraph | 16px | 16px | 15px |
| Navigation | 14px | 14px | 14px |
| Caption | 13px | 13px | 12px |
| Metadata | 12px | 12px | 11px |

Use `clamp()` for fluid display typography where appropriate.

## 3.3 Font Weights and Line Heights

| Element | Weight | Line Height |
|---|---:|---:|
| Hero H1 | 400 | 0.98–1.08 |
| Section H2 | 400 | 1.05–1.15 |
| H3 | 400 | 1.10–1.20 |
| Body | 400 | 1.65–1.80 |
| Lead | 400 | 1.45–1.60 |
| Navigation | 500 | 1.40 |
| Buttons | 500 | 1.20 |
| Metadata | 500 | 1.40 |

## 3.4 Editorial Typography Rules

- Use natural Instrument Serif character rather than making every heading bold.
- Use intentional line breaks for major headlines.
- Keep body text readable and comfortably spaced.
- Avoid unnecessarily wide paragraphs.
- Use uppercase labels sparingly.
- Do not use oversized typography for every piece of content.
- Maintain clear differences between headline, lead, body and metadata.
- Avoid excessive letter spacing.
- Do not mix multiple decorative serif families.

---

# 4. Layout & Grid System

## 4.1 Overall Layout Philosophy

The website should feel expansive and confident.

Do not use excessive side padding or narrow central containers that waste available desktop space.

The content should occupy a substantial proportion of the viewport while maintaining enough breathing room for an editorial composition.

Use asymmetrical layouts wherever appropriate.

## 4.2 Desktop Grid

**Primary grid:** 12 columns.

| Property | Specification |
|---|---|
| Columns | 12 |
| Maximum content width | 1600px |
| Standard desktop gutter | 24px |
| Large desktop gutter | 28–32px |
| Outer padding | 32–48px |
| Large desktop outer padding | 40–64px |

At standard desktop sizes, avoid automatically applying 64–80px of side padding.

The objective is to make the design feel broad and immersive without losing alignment.

## 4.3 Tablet Grid

| Property | Specification |
|---|---|
| Columns | 8 |
| Gutter | 18–20px |
| Outer padding | 24–32px |

Recompose layouts where necessary instead of simply reducing desktop column widths.

## 4.4 Mobile Grid

| Property | Specification |
|---|---|
| Columns | 4 |
| Gutter | 12–16px |
| Standard outer padding | 16–20px |
| Small mobile outer padding | 14–16px |

Mobile should use available horizontal space efficiently.

Do not place large empty margins on both sides of mobile content.

Horizontal sliders may extend to the viewport edge when appropriate.

## 4.5 Asymmetrical Composition

Avoid repeating the same 50/50 image-and-text arrangement in every section.

Use a mixture of:

- 7/5 column compositions.
- 8/4 column compositions.
- Full-width photography.
- Offset text blocks.
- Large image panels.
- Editorial split layouts.
- Full-bleed visual sections.
- Horizontal content tracks.

Each composition should be selected according to the story being communicated.

---

# 5. Spacing System

Use an 8px-based spacing foundation.

| Token | Value |
|---|---:|
| 1 | 4px |
| 2 | 8px |
| 3 | 12px |
| 4 | 16px |
| 5 | 24px |
| 6 | 32px |
| 7 | 48px |
| 8 | 64px |
| 9 | 80px |
| 10 | 112px |
| 11 | 144px |

## 5.1 Section Spacing

Desktop:

- Compact sections: 64–80px.
- Standard sections: 88–112px.
- Major editorial sections: 112–144px.

Tablet:

- Standard sections: 64–88px.

Mobile:

- Compact sections: 40–48px.
- Standard sections: 52–64px.
- Major sections: 64–80px.

Spacing must respond to content density.

Avoid excessive vertical whitespace that disconnects related content.

---

# 6. Responsive Design Philosophy

## 6.1 Mobile-First Approach

Mobile is a primary design target, not an afterthought.

The mobile experience must be independently composed to retain the website's editorial character.

The objective is not to display every desktop element vertically.

Instead:

- Prioritise the most important information.
- Use image-led storytelling.
- Introduce horizontal sliders for suitable content collections.
- Reduce supporting text at the initial viewing stage.
- Use progressive disclosure for detailed information.
- Keep navigation compact.
- Make interactions comfortable for touch.

## 6.2 Breakpoints

| Device | Width |
|---|---|
| Small Mobile | 320–374px |
| Mobile | 375–767px |
| Tablet | 768–1023px |
| Laptop | 1024–1279px |
| Desktop | 1280–1535px |
| Large Desktop | 1536px and above |

Do not rely exclusively on these breakpoints. Layouts must also respond to available component width.

## 6.3 Mobile Content Hierarchy

For long content sections, use the following structure:

1. Section heading.
2. Short introductory statement.
3. One prominent image or visual.
4. A concise content preview.
5. A slider or interactive content collection where appropriate.
6. Expandable detail or a clear route to more information.

Avoid displaying multiple long paragraphs consecutively.

## 6.4 Mobile Sliders

Use horizontal sliders for content that naturally belongs to a collection, including:

- Career milestones.
- Areas of public contribution.
- Selected public engagements.
- Photography and event galleries.
- Leadership responsibilities.
- Personal interests.

Slider behaviour:

- Horizontal touch scrolling.
- Smooth native-feeling movement.
- Clear active-card hierarchy.
- Partial visibility of the next card where it improves discoverability.
- Optional subtle pagination indicators.
- Accessible previous and next controls where useful.
- No forced autoplay.
- No unnecessary decorative arrows.
- Avoid scroll-jacking.

Do not turn every section into a slider. Long-form biographical content and important explanations should remain readable.

## 6.5 Mobile Text Management

- Avoid long paragraphs in the initial viewport.
- Use concise summaries before detailed content.
- Break complex information into meaningful sub-sections.
- Use editorial headings instead of repeated descriptive labels.
- Use expandable details only when they genuinely reduce clutter.
- Preserve the important facts and context; do not remove substance merely to make the layout shorter.
- Avoid tiny text to fit more information.

---

# 7. Photography & Image Direction

Photography should be one of the primary storytelling elements.

## 7.1 Image Priorities

Prioritise authentic and verified photographs:

1. Official portrait.
2. Legislative and ministerial responsibilities.
3. Public engagements.
4. Community interactions.
5. Jajpur and Odisha-related imagery.
6. Cultural and heritage settings.
7. Personal interests, where authentic photographs are available.

## 7.2 Photography Treatment

- Natural colour grading.
- Authentic skin tones.
- Restrained contrast adjustments.
- Consistent image quality.
- Editorial cropping.
- Intentional aspect ratios.
- Avoid excessive filters.

## 7.3 Image Composition

Use a mixture of:

- Large landscape photography.
- Portrait-oriented imagery.
- Full-width documentary photography.
- Editorial image-and-text combinations.
- Carefully selected gallery sequences.

Avoid forcing every image into the same rounded rectangle.

## 7.4 Image Integrity

- Never fabricate photographs of the subject.
- Never generate AI photographs representing real political events or public engagements.
- Do not imply participation in an event without verified photographic and contextual evidence.
- Use captions and attribution where appropriate.
- Maintain image source records.

---

# 8. Component Design Language

## 8.1 Cards

Cards should support the editorial story rather than become the primary visual language.

Use different compositions depending on content.

Permitted styles:

- Flat white editorial surfaces.
- Pale-green panels.
- Deep-green feature panels.
- Image-led cards.
- Border-separated content panels.
- Large typographic cards.

Card rules:

- Avoid excessive rounding.
- Prefer 4–8px radius where rounding is necessary.
- Use minimal or no shadows.
- Use thin borders only when needed.
- Avoid repetitive identical card grids.
- Use generous internal spacing without wasting space.

## 8.2 Buttons

Buttons should be understated, refined and responsive.

Primary button:

- Deep-green or primary-green background where appropriate.
- White text.
- Subtle border.
- Minimal corner radius.

Secondary button:

- Transparent background.
- Thin border.
- Deep-green or charcoal text.

Hover behaviour:

- Smooth background or border transition.
- Restrained colour change.
- No excessive scaling or glowing.
- Visible keyboard focus.

Button transitions: approximately 180–250ms.

## 8.3 Navigation

Navigation should feel editorial and unobtrusive.

Desktop:

- Minimal horizontal navigation.
- Strong alignment.
- Clear hierarchy.
- Avoid excessive menu items.
- No oversized decorative header.

Mobile:

- Compact navigation.
- Simple menu interaction.
- Comfortable touch targets.
- Avoid occupying too much of the screen.

## 8.4 Borders and Shadows

- Primary border: 1px solid `#D6DED6`.
- Use borders for structural separation.
- Shadows should be minimal.
- Do not add shadows to every card.
- Avoid heavy outlines and decorative frames.

---

# 9. Iconography

## 9.1 Preferred Icon Libraries

Primary consideration: Phosphor Icons.

Reference: https://phosphoricons.com/

Alternatives:

- Iconoir: https://iconoir.com/
- Hugeicons: https://hugeicons.com/

Choose one icon family for consistency.

## 9.2 Usage Rules

Use icons only when they improve comprehension or interaction.

Appropriate uses:

- Menu controls.
- Social links.
- Gallery navigation.
- External links.
- Playback controls.
- Scroll indicators.
- Accessibility-related controls.

Avoid:

- An icon beside every heading.
- Decorative icons in every card.
- Excessive use of Lucide icons.
- Mixing different icon libraries.
- Icons used as substitutes for meaningful content.

Prefer regular or light icon weights.

Typical sizes: 16px, 20px and 24px.

---

# 10. Motion & Micro-interactions

Motion should improve navigation, feedback and visual continuity.

## 10.1 Motion Principles

- Subtle.
- Purposeful.
- Smooth.
- Predictable.
- Lightweight.

## 10.2 Recommended Interactions

- Smooth anchor navigation.
- Gentle image reveal.
- Subtle gallery transitions.
- Refined button hover states.
- Horizontal slider movement.
- Restrained section entrance animations.
- Timeline progression where useful.

## 10.3 Timing

| Interaction | Duration |
|---|---:|
| Button | 180–250ms |
| Navigation | 200–300ms |
| Image transition | 500–800ms |
| Section reveal | 450–700ms |
| Gallery transition | 250–400ms |
| Timeline movement | 400–600ms |

## 10.4 Motion Restrictions

Avoid:

- Scroll-jacking.
- Continuous floating elements.
- Excessive parallax.
- Unnecessary 3D effects.
- Long entrance animations.
- Repeated animation on every small element.

Respect `prefers-reduced-motion`.

Animations must not prevent content from being accessed or understood.

---

# 11. Anti-AI-Slop Design Rules

The website must avoid generic AI-generated website aesthetics.

Strictly avoid:

1. Skeleton-style badges and status pills.
2. Unnecessary category chips.
3. Excessive Lucide icons.
4. Purple-blue gradients.
5. Glassmorphism.
6. Neon glows.
7. Floating decorative circles and blobs.
8. Repetitive rounded card grids.
9. Dashboard-style layouts.
10. Excessive shadows.
11. Oversized empty margins.
12. Excessive side padding.
13. Generic stock photography.
14. Fabricated achievements or testimonials.
15. Decorative numbers without meaningful context.
16. Unnecessary animation.
17. Repeated section layouts with no visual variation.
18. Long walls of text.
19. Artificially oversized buttons.
20. Decorative elements that compete with the subject.

The website should derive its visual character from typography, photography, composition, spacing and authentic content.

---

# 12. Accessibility & Usability

- Maintain WCAG AA contrast wherever applicable.
- Provide visible keyboard focus states.
- Use semantic heading hierarchy.
- Provide meaningful image alt text.
- Ensure keyboard-accessible galleries and sliders.
- Maintain readable text sizes.
- Provide accessible names for interactive controls.
- Ensure touch targets are comfortably sized.
- Avoid communicating meaning through colour alone.
- Verify Odia font rendering.
- Ensure responsive text remains readable at browser zoom.

---

# 13. Performance Standards

- Use AVIF or WebP for suitable photographic assets.
- Serve responsive image sizes.
- Prioritise the hero image.
- Lazy-load below-the-fold images.
- Avoid loading unnecessary font weights.
- Use font-display swap.
- Avoid unnecessary animation libraries.
- Keep slider interactions lightweight.
- Minimise layout shifts.
- Optimise large gallery assets.
- Avoid unnecessary third-party scripts.

Performance must be maintained across mobile networks and lower-powered devices.

---

# 14. Design Quality Checklist

Before considering any section complete, verify:

### Visual Design
- [ ] Correct palette usage.
- [ ] Instrument Serif and Instrument Sans applied consistently.
- [ ] Clear editorial hierarchy.
- [ ] Minimal side padding.
- [ ] Balanced visual composition.
- [ ] No generic AI-generated design patterns.

### Desktop
- [ ] Effective use of 12-column grid.
- [ ] Large, expressive typography.
- [ ] Proper use of wide viewport space.
- [ ] No unnecessarily narrow content containers.
- [ ] Consistent alignment.

### Mobile
- [ ] Independently composed layout.
- [ ] No excessive vertical text stacking.
- [ ] Appropriate horizontal sliders.
- [ ] Concise content previews.
- [ ] Comfortable touch interactions.
- [ ] No horizontal overflow outside intentional sliders.
- [ ] Readable typography and image crops.
- [ ] Minimal horizontal padding.

### Content & Photography
- [ ] Authentic photography.
- [ ] Accurate factual claims.
- [ ] No fabricated quotations or events.
- [ ] Proper image attribution where necessary.
- [ ] No unsupported achievements.

### Technical
- [ ] Responsive across all defined breakpoints.
- [ ] Keyboard accessibility.
- [ ] Reduced-motion support.
- [ ] Optimised images and fonts.
- [ ] No avoidable layout shifts.

---

# 15. Final Design Direction

The final website should feel like a premium editorial publication documenting a public figure's journey.

The visual experience should be recognisable through:

- Pale-green visual foundation.
- Deep-green and charcoal typography.
- Instrument Serif editorial headlines.
- Instrument Sans supporting typography.
- Large desktop compositions.
- Minimal side padding.
- Authentic, prominent photography.
- Asymmetrical editorial layouts.
- Mobile-first storytelling.
- Horizontal sliders where they improve content discovery.
- Restrained and purposeful interactions.

**The guiding principle:**

Make the desktop experience expansive and editorial. Make the mobile experience focused, visual and interactive.

Do not sacrifice content integrity for visual minimalism, and do not sacrifice usability for visual effects.
