import Image from "next/image";

import photograph from "@/assets/Images/career-at-glance/career at glance .png";
import {
  careerAtGlanceCopy,
  careerStatistics,
} from "@/content/career/statistics";
import { sections } from "@/content/sections";
import { selectDisplayable } from "@/lib/content/selectors";

const title = sections.find(({ id }) => id === "career-at-glance")?.title;

/* A compact photographic band: 2 × 2 figures, one row on `wide` screens. */
export function CareerAtGlanceSection() {
  return (
    <section
      id="career-at-glance"
      aria-labelledby="career-at-glance-title"
      className="bg-brand-dark-surface relative isolate overflow-clip text-center text-white"
    >
      <div className="reveal absolute inset-0 -z-10">
        <Image
          src={photograph}
          alt={careerAtGlanceCopy.photographAlt}
          fill
          sizes="(min-width: 768px) 100vw, 250vw"
          placeholder="blur"
          className="object-cover object-[50%_24%]"
        />
        <div className="bg-brand-dark-surface/80 absolute inset-0" />
      </div>

      <div className="shell py-12 lg:py-10">
        <p className="reveal text-brand-pale-green text-xs font-medium tracking-[0.18em] uppercase [--enter-y:8px] md:text-sm">
          {careerAtGlanceCopy.eyebrow}
        </p>
        <h2
          id="career-at-glance-title"
          className="type-h4 reveal mt-2 [--enter-y:12px]"
        >
          {title}
        </h2>

        <dl className="wide:mt-7 wide:grid-cols-4 mt-8 grid grid-cols-2">
          {selectDisplayable(careerStatistics).map((statistic) => (
            <div
              key={statistic.id}
              className="wide:border-l wide:px-4 wide:py-0 wide:first:border-l-0 wide:nth-[n+3]:border-t-0 flex flex-col items-center border-white/25 px-1 py-6 nth-[n+3]:border-t"
            >
              <dt className="reveal order-2 mt-3 text-[0.9375rem] leading-snug font-medium text-balance [--enter-y:8px] md:text-lg">
                {statistic.label.en}
              </dt>
              <dd className="reveal wide:text-[clamp(1.75rem,4.6vw,5.5rem)] order-1 text-[clamp(2rem,10vw,3.5rem)] leading-none font-medium whitespace-nowrap tabular-nums [--enter-y:20px] md:text-[3.5rem]">
                {statistic.value}
              </dd>
              <dd className="type-caption reveal text-brand-pale-green order-3 mt-1.5 text-balance [--enter-y:8px]">
                {statistic.supportingContext.en}
                {statistic.detail && (
                  <span className="sr-only">. {statistic.detail.en}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
