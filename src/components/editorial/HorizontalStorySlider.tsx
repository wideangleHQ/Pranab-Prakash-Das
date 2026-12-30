"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface HorizontalStorySliderProps {
  /** Accessible name of the scrollable track. */
  label: string;
  /** `<li>` elements, each setting its own width. */
  children: ReactNode;
}

/**
 * Native horizontal scrolling with optional previous/next controls. The track
 * works by touch, trackpad and arrow keys without JavaScript.
 */
export function HorizontalStorySlider({
  label,
  children,
}: HorizontalStorySliderProps) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: true });

  function measure() {
    const el = track.current;
    if (!el) return;
    const atStart = el.scrollLeft <= 1;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
    setEdges((prev) =>
      prev.atStart === atStart && prev.atEnd === atEnd
        ? prev
        : { atStart, atEnd },
    );
  }

  useEffect(() => {
    if (!track.current) return;
    const observer = new ResizeObserver(measure);
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  function step(direction: 1 | -1) {
    const el = track.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8 });
  }

  return (
    <div>
      {/* The track extends through the page gutters. */}
      <ul
        ref={track}
        role="list"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        className="relative -mx-(--page-gutter) flex snap-x snap-proximity scroll-px-(--page-gutter) gap-4 overflow-x-auto scroll-smooth px-(--page-gutter) pb-4 -outline-offset-2 *:shrink-0 *:snap-start md:gap-6"
      >
        {children}
      </ul>
      {!(edges.atStart && edges.atEnd) && (
        <div className="mt-4 flex gap-2">
          {(
            [
              ["Previous", -1, edges.atStart],
              ["Next", 1, edges.atEnd],
            ] as const
          ).map(([name, direction, atEdge]) => (
            <button
              key={name}
              type="button"
              aria-label={`${name}: ${label}`}
              // Not `disabled`, which would drop keyboard focus at the edge.
              aria-disabled={atEdge}
              onClick={() => step(direction)}
              className="border-brand-deep-green text-brand-deep-green hover:bg-brand-pale-green min-h-11 cursor-pointer border px-4 text-sm font-medium transition-colors duration-(--motion-fast) aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-transparent"
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
