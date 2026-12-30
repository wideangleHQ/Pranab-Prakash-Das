import { TimelineProgress } from "@/components/editorial/TimelineProgress";
import { Section, SectionHeading } from "@/components/layout/Section";
import {
  careerMilestones,
  leadershipJourneyCopy,
} from "@/content/career/milestones";
import { selectDisplayable } from "@/lib/content/selectors";

/**
 * Chronological timeline. From `lg` a sticky year index tracks the reader; below
 * that each entry carries its own year beside an inline rail.
 */
export function LeadershipJourneySection() {
  const milestones = selectDisplayable(careerMilestones);
  const steps = milestones.map(({ id, startDate }) => ({
    id,
    year: startDate ?? "",
  }));

  return (
    <Section id="leadership-journey">
      <header className="editorial-grid items-end">
        <div className="md:col-span-7 lg:col-span-6">
          <p className="reveal text-brand-muted-green text-xs font-medium tracking-[0.18em] uppercase [--enter-y:8px] md:text-sm">
            {leadershipJourneyCopy.eyebrow}
          </p>
          <SectionHeading
            id="leadership-journey"
            className="reveal mt-3 [--enter-y:14px]"
          />
        </div>
        <p className="type-lead reveal text-brand-charcoal max-w-[52ch] [--enter-y:12px] md:col-span-5 md:col-start-8 lg:col-span-5 lg:col-start-8">
          {leadershipJourneyCopy.intro}
        </p>
      </header>

      <div className="border-brand-border mt-12 border-t md:mt-16 lg:mt-20 lg:grid lg:grid-cols-[minmax(10rem,22%)_minmax(0,1fr)] lg:gap-x-10">
        <div className="hidden lg:block lg:pt-9">
          {/* The wrapper stretches to the row; the index sticks inside it. */}
          <TimelineProgress steps={steps} />
        </div>

        <ol role="list">
          {milestones.map((milestone) => (
            <li
              key={milestone.id}
              id={milestone.id}
              className="group/item border-brand-border grid scroll-mt-[calc(35svh-var(--header-height))] grid-cols-[0.75rem_minmax(0,1fr)] gap-x-4 border-b last:border-b-0 md:grid-cols-[minmax(8rem,22%)_2rem_minmax(0,1fr)] md:gap-x-6 lg:grid-cols-1"
            >
              {/* Inline rail and marker, below `lg`. */}
              <div
                aria-hidden="true"
                className="relative col-start-1 row-span-2 row-start-1 flex justify-center md:col-start-2 md:row-span-1 lg:hidden"
              >
                <span className="bg-brand-border group-data-[state=active]/item:bg-brand-primary group-data-[state=past]/item:bg-brand-primary absolute top-0 h-11 w-px group-first/item:hidden" />
                <span className="bg-brand-border group-data-[state=past]/item:bg-brand-primary absolute top-11 bottom-0 w-px group-last/item:hidden" />
                <span className="border-brand-muted-green bg-brand-background group-data-[state=active]/item:border-brand-primary group-data-[state=active]/item:bg-brand-primary group-data-[state=past]/item:border-brand-primary group-data-[state=past]/item:bg-brand-primary relative mt-9.75 size-2.5 shrink-0 border transition-transform duration-(--motion-standard) group-data-[state=active]/item:scale-140" />
              </div>

              <time
                dateTime={milestone.startDate ?? undefined}
                className="text-brand-muted-green group-data-[state=active]/item:text-brand-deep-green col-start-2 row-start-1 block pt-7 font-serif text-[2.25rem] leading-none tabular-nums transition-colors duration-(--motion-fast) md:col-start-1 md:text-[3rem] lg:pt-9 lg:text-2xl"
              >
                {milestone.startDate}
              </time>

              <div className="reveal col-start-2 pt-3 pb-7 [--enter-y:12px] md:col-start-3 md:row-start-1 md:pt-8 lg:col-start-1 lg:row-start-2 lg:pt-3 lg:pb-9 xl:grid xl:grid-cols-2 xl:gap-x-10">
                <h3 className="type-h4 text-brand-deep-green text-balance">
                  {milestone.title.en}
                </h3>
                <p className="type-body text-brand-charcoal mt-3 max-w-[60ch] xl:mt-0">
                  {milestone.description.en}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
