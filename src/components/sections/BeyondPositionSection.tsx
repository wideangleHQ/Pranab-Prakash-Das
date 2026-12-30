import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

import photograph from "@/assets/Images/beyond-the-position/pranab kumar das speech post.png";
import { beyondPositionCopy, profile } from "@/content/profile/profile";
import { sections } from "@/content/sections";

const eyebrow = sections.find(({ id }) => id === "beyond-position")?.title;

/*
 * Image first; on `split` screens a spread with the photograph on the left, one
 * screen tall and sticky, so it stays beside text that runs longer.
 * Page colour and gutter match the hero, so the two read as one canvas.
 */
export function BeyondPositionSection() {
  return (
    <section
      id="beyond-position"
      aria-labelledby="beyond-position-title"
      className="shell split:grid-cols-[44%_1fr] split:content-stretch split:gap-x-[clamp(1.5rem,4.5vw,6rem)] split:py-(--page-gutter) grid min-h-[calc(100svh-var(--header-height))] content-start gap-y-8 py-8"
    >
      <div className="reveal split:sticky split:top-[calc(var(--header-height)+var(--page-gutter))] split:aspect-auto split:h-[min(100svh-var(--header-height)-2*var(--page-gutter),70vw)] split:portrait:self-center split:max-h-none relative aspect-4/5 max-h-[56svh] w-full [--enter-y:16px]">
        {/* The crop, and the 70vw height limit, keep face and raised hand in frame. */}
        <Image
          src={photograph}
          alt={beyondPositionCopy.photographAlt}
          fill
          sizes="(min-width: 1024px) 65vw, 170vw"
          placeholder="blur"
          className="object-cover object-[23%_20%]"
        />
      </div>

      <div className="split:mx-0 split:max-w-none split:text-left mx-auto w-full max-w-160 self-center text-center">
        <p className="reveal text-brand-muted-green text-sm font-medium tracking-[0.18em] uppercase">
          {eyebrow}
        </p>
        <h2
          id="beyond-position-title"
          className="type-h2 reveal text-brand-deep-green mt-4 [--enter-y:20px]"
        >
          {beyondPositionCopy.heading}
        </h2>
        <p className="type-h4 reveal text-brand-deep-green mt-5 text-pretty [--enter-y:12px] lg:max-xl:mt-4 lg:max-xl:text-[1.375rem]">
          {profile.statement.en}
        </p>
        {profile.longIntroduction.en.split("\n\n").map((paragraph) => (
          <p
            key={paragraph}
            className="type-body reveal mt-4 text-pretty [--enter-y:10px] lg:max-xl:mt-3 xl:[@media(min-height:50rem)]:text-[1.0625rem]"
          >
            {paragraph}
          </p>
        ))}
        <a
          href="#career-at-glance"
          className="group text-brand-deep-green mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium tracking-[0.16em] uppercase lg:max-xl:mt-2"
        >
          {beyondPositionCopy.continueLabel}
          <ArrowDownIcon
            aria-hidden
            size="1.25rem"
            className="transition-transform duration-(--motion-standard) group-hover:translate-y-1"
          />
        </a>
      </div>
    </section>
  );
}
