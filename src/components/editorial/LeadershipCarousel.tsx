"use client";

import {
  Children,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

interface LeadershipCarouselProps {
  /** Accessible name of the carousel. */
  label: string;
  /** `<li>` cards. */
  children: ReactNode;
}

// Icon only, over the cards' edges; the shadow keeps it visible on light photos.
const arrow =
  "absolute top-1/2 z-10 flex h-12 w-9 -translate-y-1/2 cursor-pointer items-center justify-center text-white drop-shadow-[0_1px_4px_rgb(0_0_0/0.8)] focus-visible:outline-2 focus-visible:outline-white aria-disabled:cursor-default aria-disabled:opacity-35 md:w-12";

function Chevron({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="size-7 md:size-9"
    >
      <path d={d} />
    </svg>
  );
}

/**
 * Scroll-snap carousel: touch and trackpad are native; arrows, dots, arrow keys
 * and mouse dragging are added here.
 */
export function LeadershipCarousel({
  label,
  children,
}: LeadershipCarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; index: number } | null>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  /** Scroll position of each card, limited to how far the track can scroll. */
  function positions(el: HTMLUListElement) {
    const max = el.scrollWidth - el.clientWidth;
    const first = (el.children[0] as HTMLElement | undefined)?.offsetLeft ?? 0;
    return Array.from(el.children, (card) =>
      Math.min((card as HTMLElement).offsetLeft - first, max),
    );
  }

  function nearest(el: HTMLUListElement) {
    const distance = positions(el).map((p) => Math.abs(p - el.scrollLeft));
    return distance.indexOf(Math.min(...distance));
  }

  function go(index: number) {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(index, count - 1));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    el.scrollTo({
      left: positions(el)[next],
      behavior: reduce.matches ? "instant" : "smooth",
    });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    go(active + (event.key === "ArrowRight" ? 1 : -1));
  }

  function onPointerDown(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    // Allow native text selection inside card copy instead of dragging.
    if ((event.target as Element).closest("article")) return;
    const el = event.currentTarget;
    el.setPointerCapture(event.pointerId);
    el.style.scrollSnapType = "none";
    drag.current = { x: event.clientX, left: el.scrollLeft, index: active };
  }

  function onPointerMove(event: PointerEvent<HTMLUListElement>) {
    if (!drag.current) return;
    event.currentTarget.scrollLeft =
      drag.current.left - (event.clientX - drag.current.x);
  }

  function onPointerEnd(event: PointerEvent<HTMLUListElement>) {
    const start = drag.current;
    if (!start) return;
    drag.current = null;
    const el = event.currentTarget;
    const moved = start.x - event.clientX;
    // A short drag still advances one card.
    let index = nearest(el);
    if (index === start.index && Math.abs(moved) > 60) {
      index += Math.sign(moved);
    }
    go(index);
    // Restoring snap mid-scroll would jump, so wait for the scroll to settle.
    window.setTimeout(() => {
      if (!drag.current) el.style.scrollSnapType = "";
    }, 600);
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="relative">
        {/* Runs through the right gutter so the next card shows at the edge. */}
        <ul
          ref={track}
          role="list"
          tabIndex={0}
          aria-label={`${label}: use the left and right arrow keys`}
          onScroll={(event) => setActive(nearest(event.currentTarget))}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          className="relative -mr-(--page-gutter) flex cursor-grab snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain pr-(--page-gutter) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white active:cursor-grabbing md:gap-6 [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </ul>
        <button
          type="button"
          aria-label="Previous responsibility"
          // Not `disabled`, which would drop keyboard focus at the edge.
          aria-disabled={active === 0}
          onClick={() => go(active - 1)}
          className={`${arrow} left-0`}
        >
          <Chevron d="M15 4l-8 8 8 8" />
        </button>
        <button
          type="button"
          aria-label="Next responsibility"
          aria-disabled={active === count - 1}
          onClick={() => go(active + 1)}
          className={`${arrow} right-[calc(-1*var(--page-gutter))]`}
        >
          <Chevron d="M9 4l8 8-8 8" />
        </button>
      </div>
      <div className="mt-6 flex justify-center">
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show card ${index + 1} of ${count}`}
            aria-current={index === active || undefined}
            onClick={() => go(index)}
            className="group flex size-11 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className="group-aria-current:bg-brand-pale-green h-1 w-3 bg-white/35 transition-all duration-(--motion-fast) group-aria-current:w-7" />
          </button>
        ))}
      </div>
    </div>
  );
}
