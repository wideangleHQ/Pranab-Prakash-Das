import Image from "next/image";

import ScrollStack, {
  ScrollStackItem,
} from "@/components/editorial/ScrollStack";
import { SectionHeading } from "@/components/layout/Section";
import {
  contributions,
  contributionsCopy,
} from "@/content/contributions/contributions";
import { mediaAssets } from "@/content/media/assets";
import { photographs } from "@/content/media/photographs";
import { cn } from "@/lib/utils/cn";

export function ContributionsSection() {
  // This section publishes the client's own wording ahead of verification.
  const items = contributions.filter(
    ({ verificationStatus }) =>
      verificationStatus === "verified" ||
      verificationStatus === "client_provided",
  );

  return (
    <section
      id="public-contributions"
      aria-labelledby="public-contributions-title"
    >
      <header className="shell editorial-grid section-y items-end">
        <div className="md:col-span-7 lg:col-span-6">
          <p className="reveal text-brand-muted-green text-xs font-medium tracking-[0.18em] uppercase [--enter-y:8px] md:text-sm">
            {contributionsCopy.eyebrow}
          </p>
          <SectionHeading
            id="public-contributions"
            className="reveal mt-3 [--enter-y:14px]"
          />
        </div>
        <div className="reveal max-w-[56ch] space-y-4 [--enter-y:12px] md:col-span-5 md:col-start-8 lg:col-span-5 lg:col-start-8">
          {contributionsCopy.intro.map((paragraph, index) => (
            <p
              key={index}
              className={cn(
                index === 0
                  ? "type-lead text-brand-charcoal"
                  : "type-body text-brand-muted-green",
              )}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </header>

      {/* Page scrolling, so there is no scroll box inside the page. The stack
          pins 5rem down to clear the navigation and leave room for the text. */}
      <ScrollStack useWindowScroll smoothScroll={false} stackPosition="5rem">
        {items.map((contribution, index) => {
          const image = mediaAssets.find(
            ({ id }) => id === contribution.imageAssetIds[0],
          );
          const src = image && (photographs[image.id] ?? image.src);
          return (
            <ScrollStackItem key={contribution.id}>
              {src && image.usagePermission === "approved" && (
                <Image
                  src={src}
                  alt={image.alt.en}
                  fill
                  sizes="(min-width: 1024px) 100vw, 170vw"
                  className="object-cover"
                  style={{ objectPosition: image.focalPoint }}
                />
              )}
              {/* Legibility gradient; separate from the stacking shade. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-[#0b0b0c]/95 via-[#0b0b0c]/70 via-50% to-transparent"
              />
              {/* Above the shade, so text is never dimmed. */}
              <article className="relative z-10 mt-auto p-4 md:p-10 lg:p-14 [@media(max-height:44rem)]:lg:p-6">
                <p className="text-brand-pale-green font-serif text-lg leading-none tabular-nums md:text-2xl">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 max-w-[20ch] font-serif text-[clamp(1.625rem,min(5vw,7svh),4rem)] leading-none text-balance">
                  {contribution.title.en}
                </h3>
                <p className="text-brand-pale-green mt-2 text-sm font-medium md:mt-3 md:text-xl">
                  {contribution.summary.en}
                </p>
                <p className="mt-2 max-w-[68ch] text-[0.8125rem] leading-normal md:mt-3 md:text-base md:leading-relaxed">
                  {contribution.evidence?.en}
                </p>
                {contribution.context && (
                  <p className="mt-2 max-w-[60ch] font-serif text-[0.9375rem] leading-snug md:mt-3 md:text-xl">
                    {contribution.context.en}
                  </p>
                )}
              </article>
            </ScrollStackItem>
          );
        })}
      </ScrollStack>
    </section>
  );
}
