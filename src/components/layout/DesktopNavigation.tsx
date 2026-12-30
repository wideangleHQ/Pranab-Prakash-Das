"use client";

import { sections } from "@/content/sections";
import { useActiveSection } from "@/hooks/useActiveSection";

const links = sections.filter((section) => "primaryNav" in section);

export function DesktopNavigation() {
  const active = useActiveSection();
  const section = sections.find(({ id }) => id === active);
  const highlighted =
    section && "navParent" in section ? section.navParent : active;

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex">
        {links.map(({ id, primaryNav }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === highlighted ? "location" : undefined}
              className="decoration-brand-primary hover:text-brand-primary aria-[current]:text-brand-deep-green flex min-h-11 items-center px-3 text-sm font-medium decoration-2 underline-offset-8 transition-colors duration-(--motion-fast) aria-[current]:underline"
            >
              {primaryNav}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
