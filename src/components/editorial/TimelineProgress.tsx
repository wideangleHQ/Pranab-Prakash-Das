"use client";

import { useEffect, useRef } from "react";

interface Step {
  /** DOM id of the milestone this year links to. */
  id: string;
  year: string;
}

/** A milestone is current once its top passes this share of the viewport. */
const READING_LINE = 0.4;

/**
 * Sticky year index that follows the scroll. It writes `data-state` and a
 * progress variable straight to the DOM, so scrolling never re-renders React
 * and the timeline itself stays server-rendered.
 */
export function TimelineProgress({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = root.current;
    const section = nav?.closest("section");
    if (!nav || !section) return;

    const items = steps.map(({ id }) => document.getElementById(id));
    const links = nav.querySelectorAll("a");
    let current = -1;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      const tops = items.map((item) => item!.getBoundingClientRect().top);
      const index = Math.max(
        0,
        tops.findLastIndex((top) => top <= line),
      );
      const next = tops[index + 1];
      const between =
        next === undefined
          ? 0
          : Math.min(
              1,
              Math.max(0, (line - tops[index]!) / (next - tops[index]!)),
            );

      nav.style.setProperty(
        "--progress",
        String((index + between) / Math.max(1, steps.length - 1)),
      );
      if (index === current) return;
      current = index;

      items.forEach((item, i) => {
        const state = i < index ? "past" : i === index ? "active" : "upcoming";
        item!.dataset.state = state;
        const link = links[i]!;
        link.dataset.state = state;
        if (i === index) link.setAttribute("aria-current", "step");
        else link.removeAttribute("aria-current");
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    // Listen to scrolling only while the section is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
      } else {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      }
      // Runs on entering and leaving, which also settles the end state.
      update();
    });
    observer.observe(section);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [steps]);

  return (
    <nav
      ref={root}
      aria-label="Journey years"
      className="hidden self-start lg:block lg:[@media(min-height:34rem)]:sticky lg:[@media(min-height:34rem)]:top-[calc(var(--header-height)+2rem)]"
    >
      <ol role="list" className="relative py-0">
        {/* Track from the first marker to the last, and its filled part. */}
        <li
          aria-hidden="true"
          className="bg-brand-border absolute top-6 bottom-6 left-[0.3125rem] w-px"
        >
          <span className="bg-brand-primary absolute inset-y-0 -left-px w-0.75 origin-top [transform:scaleY(var(--progress,0))]" />
        </li>
        {steps.map(({ id, year }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="group text-brand-muted-green data-[state=active]:text-brand-deep-green data-[state=upcoming]:text-brand-muted-grey relative flex h-12 items-center gap-5 transition-colors duration-(--motion-fast)"
            >
              <span
                aria-hidden="true"
                className="border-brand-muted-green bg-brand-background group-data-[state=active]:border-brand-primary group-data-[state=active]:bg-brand-primary group-data-[state=past]:border-brand-primary group-data-[state=past]:bg-brand-primary size-2.75 shrink-0 border transition-transform duration-(--motion-standard) group-data-[state=active]:scale-140"
              />
              <span className="origin-left font-serif text-[1.75rem] leading-none tabular-nums decoration-1 underline-offset-4 transition-transform duration-(--motion-standard) group-hover:underline group-data-[state=active]:scale-130">
                {year}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
