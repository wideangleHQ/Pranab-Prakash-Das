import type { ReactNode } from "react";

import { sections, type SectionId } from "@/content/sections";
import { cn } from "@/lib/utils/cn";

interface SectionProps {
  id: SectionId;
  className?: string;
  children: ReactNode;
}

/** Section boundary: anchor ID, accessible name, vertical rhythm, gutters. */
export function Section({ id, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("section-y", className)}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  className,
}: Omit<SectionProps, "children">) {
  return (
    <h2
      id={`${id}-title`}
      className={cn("type-h2 text-brand-deep-green", className)}
    >
      {sections.find((section) => section.id === id)?.title}
    </h2>
  );
}
