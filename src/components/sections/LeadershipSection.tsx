import Image from "next/image";

import { LeadershipCarousel } from "@/components/editorial/LeadershipCarousel";
import { Section } from "@/components/layout/Section";
import {
  leadershipExperience,
  leadershipOrganisationCopy,
} from "@/content/leadership/leadership";
import { mediaAssets } from "@/content/media/assets";
import { photographs } from "@/content/media/photographs";
import { selectDisplayable } from "@/lib/content/selectors";

/**
 * Party organisational roles: a vertical title beside a carousel of large image
 * cards. Below `lg` the title sits above the carousel.
 *
 * Keeps the `leadership-responsibilities` ID for existing navigation/observer
 * hooks while exposing `#leadership-organisation` as the section anchor.
 */
export function LeadershipSection() {
  const entries = selectDisplayable(leadershipExperience);

  return (
    <div id="leadership-organisation" className="scroll-mt-(--header-height)">
      <Section
        id="leadership-responsibilities"
        className="bg-brand-deep-green wide:[--card-h:clamp(20rem,100svh-var(--header-height)-2*var(--section-pad)-4.25rem,38rem)] text-white [--card-h:32rem]"
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-10">
          {/* Bottom padding keeps the title level with the cards, not the controls. */}
          <header className="flex flex-col gap-3 lg:flex-row lg:items-end lg:pb-[4.5rem]">
            <p className="text-brand-pale-green text-xs font-medium tracking-[0.18em] uppercase lg:order-2 lg:rotate-180 lg:[writing-mode:vertical-rl]">
              {leadershipOrganisationCopy.eyebrow}
            </p>
            <h2
              id="leadership-responsibilities-title"
              className="type-h2 text-balance lg:order-1 lg:max-h-(--card-h) lg:rotate-180 lg:[writing-mode:vertical-rl]"
            >
              {leadershipOrganisationCopy.heading}
            </h2>
          </header>

          <LeadershipCarousel label="Party leadership and organisation">
            {entries.map((entry) => {
              const image = mediaAssets.find(
                ({ id }) => id === entry.imageAssetIds?.[0],
              );
              const src = image && (photographs[image.id] ?? image.src);
              return (
                <li
                  key={entry.id}
                  className="bg-brand-dark-surface relative flex min-h-(--card-h) w-[88%] shrink-0 snap-start flex-col justify-end overflow-hidden md:w-[76%] lg:w-[72%]"
                >
                  {src && image.usagePermission === "approved" && (
                    <Image
                      src={src}
                      alt={image.alt.en}
                      fill
                      draggable={false}
                      sizes="(min-width: 1024px) 64vw, 88vw"
                      className="object-cover"
                      style={{ objectPosition: image.focalPoint }}
                    />
                  )}
                  <article className="relative cursor-text bg-linear-to-t from-[#07120d]/95 via-[#07120d]/80 to-transparent px-9 pt-24 pb-5 select-text md:px-12 md:pt-28 md:pb-8 lg:px-14 lg:pt-32 lg:pb-10">
                    <p className="text-brand-pale-green text-xs font-medium tracking-[0.14em] uppercase">
                      {entry.periodLabel?.en}
                    </p>
                    <h3 className="mt-2 font-serif text-[clamp(1.75rem,3.2vw,3rem)] leading-none text-balance">
                      {entry.title.en}
                    </h3>
                    <p className="text-brand-pale-green mt-3 text-sm font-medium md:text-base">
                      {entry.organisation.en}
                    </p>
                    <p className="mt-2 max-w-[60ch] text-sm leading-relaxed md:text-base">
                      {entry.description.en}
                    </p>
                  </article>
                </li>
              );
            })}
          </LeadershipCarousel>
        </div>
      </Section>
    </div>
  );
}
