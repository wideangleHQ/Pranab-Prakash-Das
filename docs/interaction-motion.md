# Interaction & Motion System
## Pranab Prakash Das — Personal Editorial Website

**Document:** `interaction-motion.md`  
**Project:** Pranab Prakash Das — Personal Profile Website  
**Experience Direction:** Calm Immersive Editorial  
**Motion Style:** Cinematic · Subtle · Smooth · Purposeful  
**Audience Priority:** Comfortable and accessible for all age groups  
**Implementation:** CSS First · Selective Motion for React · Native Browser Behaviour

---

# 1. Motion Philosophy

## 1.1 The Experience We Want

The website should feel like an interactive editorial publication.

As visitors explore the website, typography, photography and content should reveal themselves naturally. Scrolling should feel smooth and uninterrupted, while selected sections should introduce immersive visual storytelling.

The motion language should communicate:

- Elegance.
- Confidence.
- Continuity.
- Professionalism.
- Human connection.
- Editorial sophistication.

The website must not feel like a motion-design experiment.

Its purpose is to help visitors understand Pranab Prakash Das's public journey comfortably, with motion adding visual depth rather than becoming the main attraction.

## 1.2 Core Principles

1. **Comfort Before Effects:** Every animation must improve the experience or reinforce the storytelling.
2. **Subtle Immersion:** Create depth through typography, photography, transitions and composition.
3. **Natural Scrolling:** Never make visitors fight the page to reach information.
4. **Consistent Interactions:** Buttons, cards, links and controls must share a coherent motion language.
5. **Responsive Motion:** Animation behaviour must adapt to device capabilities and viewport size.
6. **Accessibility First:** Respect reduced-motion preferences.
7. **Performance First:** Prioritise lightweight CSS and browser-native capabilities.
8. **No Unnecessary Waiting:** Never delay access to important information for a visual reveal.

---

# 2. Motion Intensity System

Use three levels of motion.

| Level | Intensity | Application |
|---|---|---|
| Level 1 | Minimal | Buttons, links, navigation and controls |
| Level 2 | Moderate | Image reveals, text reveals and section transitions |
| Level 3 | Immersive | Selected sticky storytelling and large editorial compositions |

Level 1 should be used throughout the website.

Level 2 should be used selectively.

Level 3 should be reserved for a small number of important storytelling moments.

Do not apply the same animation to every section.

---

# 3. Motion Design Tokens

Define central motion tokens rather than assigning arbitrary durations throughout the application.

## 3.1 Duration Scale

| Token | Duration | Usage |
|---|---:|---|
| Instant | 120ms | Small visual feedback |
| Fast | 180ms | Buttons and simple controls |
| Standard | 260ms | Cards, links and navigation |
| Moderate | 400ms | Image and text transitions |
| Editorial | 600ms | Section reveals |
| Immersive | 800ms | Selected large image transitions |

Avoid unnecessarily long animations.

Important information should never require a visitor to wait for a long entrance sequence.

## 3.2 Easing

Use a consistent easing system.

| Token | Suggested Curve | Usage |
|---|---|---|
| Ease Standard | `ease-out` | Basic interactions |
| Ease Smooth | `cubic-bezier(0.22, 1, 0.36, 1)` | Editorial reveals |
| Ease In-Out | `cubic-bezier(0.65, 0, 0.35, 1)` | Image and layout transitions |
| Ease Linear | `linear` | Scroll-progress animations |

Avoid exaggerated bounce, elastic and spring effects.

The visual language should feel controlled and composed.

## 3.3 Movement Distances

Keep movement restrained.

| Element | Suggested Movement |
|---|---:|
| Button feedback | 1–2px |
| Card hover | 2–4px |
| Text reveal | 12–24px |
| Image reveal | 12–30px |
| Section entrance | 16–28px |
| Navigation transition | 4–8px |

Avoid large sudden movements, especially on mobile.

## 3.4 Central CSS Tokens

Create central tokens in the global styling system.

Example:

```css
:root {
  --motion-instant: 120ms;
  --motion-fast: 180ms;
  --motion-standard: 260ms;
  --motion-moderate: 400ms;
  --motion-editorial: 600ms;
  --motion-immersive: 800ms;

  --ease-standard: ease-out;
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-layout: cubic-bezier(0.65, 0, 0.35, 1);
}
```

All interactive components should reference these tokens.

---

# 4. Text Animation System

Typography is one of the website's strongest visual assets.

Instrument Serif headlines should receive carefully designed entrance animations without sacrificing readability.

## 4.1 Headline Reveal

Use a simple editorial reveal for major headlines.

Preferred behaviour:

- Text begins in its natural position with a slight vertical offset.
- Opacity increases smoothly.
- Text moves into its final position.
- Animation completes quickly.
- Final text remains completely static.

Suggested properties:

- Initial opacity: 0.
- Initial vertical offset: 18–24px.
- Final opacity: 1.
- Final vertical offset: 0.
- Duration: 500–650ms.

Use one animation per heading rather than animating every word independently.

## 4.2 Line-by-Line Reveal

Use line-based reveals selectively for:

- Hero headlines.
- Major editorial statements.
- Important section headings.

Each line may reveal with a small stagger.

Recommended stagger:

- 60–100ms between lines.
- Maximum three or four independently animated lines.

Avoid excessive character-by-character animations.

They can reduce readability and make the website feel unnecessarily theatrical.

## 4.3 Supporting Paragraphs

Supporting paragraphs should use simpler transitions.

Recommended:

- Small opacity transition.
- Vertical movement of approximately 8–12px.
- Duration: 350–450ms.

Avoid animated word-by-word paragraph reveals.

Visitors should be able to read supporting information immediately.

## 4.4 Text Animation Restrictions

Never:

- Keep important text invisible until scrolling.
- Use continuous text animations.
- Animate body paragraphs character by character.
- Use flashing or blinking text.
- Use excessively large vertical movement.
- Delay essential information for decorative animation.

---

# 5. Image Animation System

Photography should carry much of the immersive visual experience.

Image transitions should feel like an editorial publication revealing documentary photographs.

## 5.1 Image Reveal

Preferred animation:

1. Image container remains in its final layout position.
2. Image begins slightly clipped or visually concealed.
3. Image reveals through a simple clipping transition.
4. Image reaches its natural full-frame presentation.

Recommended techniques:

- CSS `clip-path`.
- Overflow-hidden image wrappers.
- Subtle opacity transitions.
- Small scale transitions where appropriate.

Recommended duration: 500–800ms.

Avoid excessive scaling or distortion.

## 5.2 Image Scale Transition

A subtle image scale transition can be used when revealing selected photographs.

Example:

- Initial scale: 1.035.
- Final scale: 1.
- Duration: 650–800ms.
- Easing: Editorial.

Do not apply this to every image.

Avoid continuous image zoom.

## 5.3 Image Hover Behaviour

On desktop:

- Image may scale slightly on hover.
- Optional caption opacity transition.
- Optional subtle overlay transition.
- Duration: 400–600ms.

On mobile:

- No hover-dependent content.
- No unnecessary image zoom.
- Important captions must remain accessible.

## 5.4 Full-Bleed Photography

Selected editorial sections may use large photographic compositions.

Use:

- Natural image crops.
- Controlled reveal.
- Subtle movement within a fixed image frame.
- Clear contrast for any overlaid text.

Avoid aggressive parallax.

The image should remain visually stable enough for comfortable reading.

## 5.5 Image Loading

Motion must not create a blank or invisible image area.

- Reserve image dimensions.
- Maintain the final layout before loading.
- Use an appropriate placeholder background.
- Prioritise important hero photography.
- Lazy-load below-the-fold imagery.
- Avoid delaying an image reveal until the entire page has loaded.

---

# 6. Scroll-Triggered Animations

## 6.1 General Behaviour

Use scroll-triggered animation to introduce content as visitors naturally explore the page.

Preferred effects:

- Fade-in with small vertical movement.
- Image reveals.
- Headline reveals.
- Subtle timeline progression.
- Small visual transitions between editorial compositions.

Animations should usually occur once when the element enters the viewport.

Do not repeatedly animate content every time the visitor scrolls slightly up and down.

## 6.2 Trigger Behaviour

Use Intersection Observer for simple visibility-triggered interactions where needed.

Recommended behaviour:

- Trigger when approximately 15–25% of the element becomes visible.
- Start the animation.
- Complete the transition.
- Keep the final state visible.

For content that should remain available when JavaScript is disabled, the default rendered state must be visible.

Avoid making critical content depend on successful animation initialisation.

## 6.3 Staggered Content

For a small group of related elements:

- Introduce a slight stagger.
- Keep the group transition coordinated.
- Avoid animating every child independently.

Suggested stagger: 70–100ms.

Do not create long sequences where visitors have to wait for a full section to appear.

---

# 7. Sticky & On-Scroll Editorial Storytelling

Sticky positioning should be one of the website's most important immersive tools, but it must be used selectively.

## 7.1 General Concept

Use sticky layouts to create a relationship between photography and supporting editorial content.

Example:

- A large photograph remains visible on one side.
- Supporting text changes as the visitor scrolls through a sequence.
- The visual composition remains stable while the narrative progresses.
- The next section enters naturally when the sequence finishes.

This is suitable for a small number of sections, such as:

- Leadership journey.
- Administrative and ministerial responsibilities.
- Jajpur and Odisha heritage storytelling.

## 7.2 Sticky Layout Behaviour

Desktop:

- Use a sticky visual panel within a clearly defined section.
- Keep the image composition stable.
- Present supporting information in a readable scrolling column.
- Change images or supporting details only when the relevant narrative item enters the active region.
- Release the sticky panel at the end of its containing section.

Recommended sticky top offset: account for the actual header height and available viewport space.

Do not create an unnecessarily long sticky sequence.

## 7.3 Sticky Duration

A sticky experience should be short enough to remain understandable.

Recommended:

- Two to four narrative steps.
- One primary visual relationship per sequence.
- Clear transition between steps.
- Natural release into the next section.

Avoid locking a visitor into a long sequence of content.

## 7.4 Mobile Sticky Behaviour

Mobile should not simply inherit the desktop sticky interaction.

Preferred mobile approach:

- Convert the narrative into concise stacked visual stories or horizontal slides.
- Use a prominent image for each step.
- Keep the description short.
- Allow natural vertical scrolling.
- Avoid full-screen sticky sections that occupy several consecutive scroll lengths.
- Avoid nested scrolling.

If a sticky element is used on mobile, it must not obscure text, navigation or essential controls.

The default mobile experience should remain natural vertical scrolling.

## 7.5 Sticky Interaction Restrictions

Avoid:

- Scroll-jacking.
- Forced scrolling.
- Preventing visitors from leaving a section.
- Unnatural scroll speed changes.
- Excessive parallax.
- Long sticky panels.
- Complicated interactions dependent on precise scroll positions.

The visitor must remain in control at all times.

---

# 8. Section Transition System

Transitions between major sections should feel visually connected.

Use:

- Background colour transitions through section composition rather than animated page-wide colour changes.
- Image continuity where appropriate.
- Thin editorial dividers.
- Subtle entrance transitions.
- Typography-led transitions.

Avoid:

- Full-screen transition overlays.
- Flashing colour changes.
- Excessive animated separators.
- Repeated loading effects.
- Artificial page transitions that delay navigation.

The website should feel like one continuous editorial story.

---

# 9. Button Micro-interactions

All buttons should share a consistent interaction language.

## 9.1 Primary Buttons

Default:

- Deep green background.
- White text.
- Subtle border.
- Minimal radius.

Hover:

- Slight colour adjustment.
- Optional 1–2px movement.
- Smooth transition.

Active:

- Return to natural position.
- Slight visual compression if appropriate.

Focus:

- Clearly visible keyboard focus ring.
- Adequate contrast.

Suggested duration: 180–250ms.

## 9.2 Secondary Buttons

Default:

- Transparent background.
- Thin border.
- Deep-green or charcoal text.

Hover:

- Subtle background fill.
- Border colour transition.
- Text colour adjustment.

Avoid excessive scaling.

## 9.3 Text Links

Use understated editorial interactions.

Examples:

- Underline reveals from left to right.
- Text colour transitions to primary green.
- Small directional arrow movement where appropriate.

Do not attach decorative icons to every link.

## 9.4 Touch Behaviour

On touch devices:

- Use clear pressed states.
- Do not rely on hover.
- Do not make buttons change position significantly.
- Maintain comfortable touch targets.
- Ensure interactive states do not persist incorrectly after tapping.

---

# 10. Card Micro-interactions

Cards should feel responsive without behaving like animated dashboard widgets.

## 10.1 Image-Led Cards

On desktop hover:

- Image scale: approximately 1.02.
- Text colour transition where relevant.
- Optional subtle image overlay.
- Duration: 300–450ms.

## 10.2 Editorial Content Cards

Use:

- Small vertical movement.
- Border transition.
- Subtle background transition.
- Optional directional text movement.

Keep the movement restrained.

## 10.3 Timeline Cards

Use:

- Active timeline marker change.
- Subtle text emphasis.
- Small opacity transition.
- Optional image transition.

Do not make the entire timeline bounce or move continuously.

## 10.4 Mobile Card Behaviour

- No hover-only interactions.
- No large card lifts.
- Use native horizontal scrolling when the content is a collection.
- Maintain readable content without requiring interaction.
- Avoid making every card a clickable surface unless it has a meaningful action.

---

# 11. Navigation & Header Interactions

## 11.1 Desktop Navigation

- Smooth underline transitions.
- Subtle active-state change.
- Small colour transitions.
- Minimal movement.

If the header changes appearance while scrolling:

- Use a restrained background transition.
- Maintain readable contrast.
- Avoid abrupt height changes.
- Avoid excessive blur and glass effects.

## 11.2 Mobile Navigation

- Simple menu opening and closing.
- Smooth panel or sheet transition.
- Clear close control.
- Keyboard and screen-reader accessibility.
- Lock background scrolling only while the menu is actually open.
- Restore focus appropriately after closing.

Avoid complicated animated menu sequences.

---

# 12. Horizontal Slider Interactions

Horizontal sliders are important for the mobile editorial experience.

## 12.1 Behaviour

- Use natural touch movement.
- Use CSS scroll snapping where appropriate.
- Maintain consistent spacing.
- Show a small portion of the next card when useful.
- Use restrained active-state indicators.
- Keep content readable.

## 12.2 Desktop Behaviour

- Support mouse and trackpad interactions.
- Provide visible navigation controls where necessary.
- Ensure keyboard navigation.
- Do not require a custom cursor.

## 12.3 Mobile Behaviour

- Native touch scrolling.
- No forced autoplay.
- No automatic slide movement.
- No mandatory full-card snapping if it interferes with natural reading.
- Ensure partial-card visibility does not hide important content.

## 12.4 Slider Accessibility

- Use appropriate semantic structure.
- Provide accessible labels.
- Ensure keyboard users can access all items.
- Do not hide content solely because it is outside the initial viewport.
- Keep focus movement predictable.

---

# 13. Gallery & Lightbox Motion

The image gallery should provide a premium viewing experience.

## 13.1 Gallery Interaction

- Subtle image hover.
- Smooth image selection.
- Clear active image state.
- Accessible lightbox.
- Keyboard navigation.
- Escape to close.
- Clear previous and next controls.

## 13.2 Lightbox Transitions

Recommended:

- Opacity transition for the overlay.
- Small scale transition for the image.
- Smooth previous/next image transition.
- Background scroll lock while open.
- Proper focus management.

Avoid elaborate 3D transitions or long image-loading animations.

---

# 14. Responsive Motion Strategy

Animation intensity must adapt to the device and the user's preferences.

| Interaction | Desktop | Tablet | Mobile |
|---|---|---|---|
| Hero text reveal | Yes | Yes | Simplified |
| Line-by-line heading | Selectively | Limited | Usually disabled |
| Image reveal | Yes | Yes | Simplified |
| Image hover zoom | Yes | Limited | Disabled |
| Sticky storytelling | Selectively | Limited | Prefer natural scrolling |
| Parallax | Avoid by default | Disabled | Disabled |
| Section reveal | Yes | Yes | Subtle |
| Card hover | Yes | Limited | Pressed state only |
| Horizontal slider | Controls + scroll | Touch + scroll | Native touch |
| Lightbox | Yes | Yes | Yes |

Device capability should also be considered.

Do not assume that a desktop device is always powerful or that every mobile device has the same performance.

---

# 15. Accessibility & Reduced Motion

Accessibility is mandatory.

## 15.1 Reduced Motion

Respect:

```css
@media (prefers-reduced-motion: reduce) {
  /* Disable non-essential motion */
}
```

When reduced motion is enabled:

- Disable large image movements.
- Disable parallax.
- Disable scroll-driven decorative animations.
- Remove large text translations.
- Replace reveals with immediate visibility or simple opacity changes.
- Disable automatic movement.
- Keep navigation and controls fully functional.

## 15.2 Content Visibility

Important content must never depend on animation.

The page must remain readable when:

- JavaScript is disabled.
- Animation libraries fail to load.
- The browser does not support scroll-driven animations.
- Reduced motion is enabled.
- The device has limited processing capability.

## 15.3 Accessibility Testing

Verify:

- Keyboard access.
- Visible focus.
- Screen-reader labels.
- No focus traps outside modal interactions.
- No essential hover-only content.
- No distracting motion.
- No unexpected scroll behaviour.

---

# 16. Performance & Implementation Strategy

## 16.1 Preferred Technology

Use the following priority:

1. Native CSS transitions and animations.
2. Native browser scrolling and sticky positioning.
3. CSS scroll-driven animations when supported and appropriate.
4. Intersection Observer for simple scroll-triggered effects.
5. Motion for React for interactions requiring more complex orchestration.

Do not use multiple animation libraries for the same visual behaviour.

## 16.2 CSS First

Use CSS for:

- Button transitions.
- Underline reveals.
- Basic image scaling.
- Simple opacity transitions.
- Card hover states.
- Small transforms.
- Basic scroll snapping.

## 16.3 Motion for React

Use Motion for React only for:

- Complex coordinated text reveals.
- Selected image transitions.
- Interactive gallery transitions.
- Small groups of orchestrated editorial elements.
- More complex sticky narrative states where necessary.

Keep animated components isolated.

Avoid making entire sections client-rendered solely for one animation.

## 16.4 Scroll-Driven CSS

Use modern CSS scroll-driven animations where suitable.

Requirements:

- Feature detection with `@supports`.
- Progressive enhancement.
- A static fallback.
- Reduced-motion support.
- No dependence on unsupported browser behaviour.

Do not install a scroll-animation polyfill automatically.

## 16.5 Performance Rules

Prefer animating:

- `transform`.
- `opacity`.

Avoid repeatedly animating:

- `width`.
- `height`.
- `top`.
- `left`.
- Complex layout dimensions.

Use `will-change` only when profiling demonstrates a need. Do not apply it globally.

Avoid unnecessary JavaScript scroll listeners.

---

# 17. Anti-Patterns — Strictly Prohibited

Do not introduce:

1. Scroll-jacking.
2. Forced scrolling.
3. Continuous floating elements.
4. Excessive parallax.
5. Aggressive 3D transformations.
6. Long character-by-character text animations.
7. Animated body paragraphs.
8. Flashing or blinking content.
9. Excessive bounce effects.
10. Auto-playing carousels.
11. Automatic image zoom.
12. Long page-loading sequences.
13. Large movement on every section.
14. Hover-dependent mobile content.
15. Repeated animations every time an element enters the viewport.
16. Complex animation frameworks for simple transitions.
17. Sticky layouts that obstruct reading.
18. Unnecessary cursor-following effects.
19. Animation that delays access to information.
20. Motion that reduces accessibility.

The website must feel premium through restraint, not the number of animations it contains.

---

# 18. Suggested Motion Distribution Across the Website

The following is a motion-planning guide, not a fixed implementation requirement.

| Website Section | Recommended Motion |
|---|---|
| Hero | Refined headline reveal + subtle image reveal |
| Beyond the Position | Simple text and image entrance |
| Early Life | Editorial image reveal |
| Career at a Glance | Number emphasis + restrained entrance |
| Leadership Journey | Sticky image with changing narrative on desktop |
| Ministerial Experience | Simple content transitions |
| Public Contributions | Horizontal slider + card micro-interactions |
| Organisational Leadership | Subtle timeline or content reveal |
| Odisha Roots | Large documentary image reveal |
| Public Engagements | Gallery and image transitions |
| Personal Interests | Simple image-led slider |
| Closing Section | Restrained editorial statement reveal |

Do not force every section to contain an animation.

Some sections should remain completely static to provide visual breathing space.

---

# 19. Testing & Quality Assurance

## 19.1 Device Testing

Test on:

- Small mobile screens.
- Standard mobile screens.
- Large mobile screens.
- Tablets.
- Laptops.
- Standard desktop.
- Large desktop.

Test both portrait and landscape orientations.

## 19.2 Interaction Testing

Verify:

- Header transitions.
- Hero reveals.
- Image reveals.
- Sticky sections.
- Timeline interactions.
- Horizontal sliders.
- Button feedback.
- Card hover.
- Gallery lightbox.
- Mobile navigation.
- Reduced-motion behaviour.

## 19.3 Performance Testing

Use Chrome DevTools and Lighthouse.

Check:

- Frame drops.
- Layout shifts.
- Main-thread blocking.
- Excessive JavaScript.
- Image loading behaviour.
- Scroll smoothness.
- Interaction responsiveness.

Test on real mobile devices where possible.

## 19.4 Acceptance Criteria

- [ ] Motion feels consistent across the website.
- [ ] No section blocks natural scrolling.
- [ ] All important text remains accessible.
- [ ] Image transitions are smooth.
- [ ] Sticky layouts release naturally.
- [ ] Mobile animations are simplified.
- [ ] Buttons and cards share consistent feedback.
- [ ] No autoplay movement.
- [ ] Reduced-motion preferences are respected.
- [ ] No unnecessary animation dependencies.
- [ ] No significant performance degradation.
- [ ] The website remains usable without decorative animation.

---

# 20. Final Motion Direction

The website should create an immersive editorial experience through carefully composed motion.

Its motion identity should be recognised through:

- Elegant Instrument Serif headline reveals.
- Subtle Instrument Sans supporting text transitions.
- Smooth documentary image reveals.
- Selective sticky storytelling.
- Simple sliding interactions.
- Consistent button and card micro-interactions.
- Natural navigation transitions.
- Responsive motion behaviour.
- Accessible reduced-motion alternatives.

**The guiding principle:**

Make the experience immersive without making it demanding.

Let the visitor discover the story at their own pace. Motion should guide attention, photography should establish emotion, typography should establish authority, and the content should always remain the most important part of the experience.
