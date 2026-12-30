import {
  BankIcon,
  MapPinIcon,
  StackIcon,
} from "@phosphor-icons/react/dist/ssr";

import { Section } from "@/components/layout/Section";
import {
  regionalAssociations,
  rootedInOdishaCopy,
} from "@/content/regional/regional-association";

/** Icon and accented word for each point. `BankIcon` is the landmark glyph. */
const marks = {
  "regional-jajpur": { Icon: MapPinIcon, accent: "Jajpur" },
  "regional-biraja": { Icon: BankIcon, accent: "Biraja Khetra" },
  "regional-heritage": { Icon: StackIcon, accent: "Heritage" },
};

/** A short interlude: one row on desktop, compact rows on phones. */
export function OdishaSection() {
  // Client-supplied copy is published here, as in Administrative Experience.
  const points = regionalAssociations.filter(
    ({ verificationStatus }) =>
      verificationStatus === "verified" ||
      verificationStatus === "client_provided",
  );
  const [lead, accent] = rootedInOdishaCopy.heading;

  return (
    <Section
      id="rooted-in-odisha"
      className="text-brand-charcoal flex grow flex-col justify-center bg-white py-8! *:w-full md:pt-10! md:pb-6!"
    >
      <div className="grid gap-y-8 lg:grid-cols-[1.35fr_3fr] lg:gap-x-10 xl:gap-x-14">
        <header>
          <p className="text-brand-muted-green text-xs font-medium tracking-[0.18em] uppercase">
            {rootedInOdishaCopy.eyebrow}
          </p>
          <h2
            id="rooted-in-odisha-title"
            className="text-brand-deep-green mt-2 font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] leading-none text-balance"
          >
            {lead} <span className="text-brand-primary">{accent}</span>
          </h2>
          <p className="mt-3 max-w-[48ch] text-sm leading-relaxed">
            {rootedInOdishaCopy.intro}
          </p>
        </header>

        <ul role="list" className="grid gap-y-5 md:grid-cols-3">
          {points.map((point) => {
            const { Icon, accent } = marks[point.id as keyof typeof marks];
            const [before, after] = point.title.en.split(accent);
            return (
              <li
                key={point.id}
                className="border-brand-deep-green/20 grid grid-cols-[1.5rem_minmax(0,1fr)] content-start gap-x-3 md:block md:border-l md:px-5 md:first:max-lg:border-l-0 md:first:max-lg:pl-0 xl:px-7"
              >
                <Icon
                  aria-hidden="true"
                  weight="light"
                  className="text-brand-primary mt-0.5 size-6"
                />
                <div>
                  <h3 className="text-brand-deep-green font-serif text-xl leading-tight text-balance md:mt-3 xl:text-2xl">
                    {before}
                    <span className="text-brand-primary">{accent}</span>
                    {after}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed">
                    {point.description.en}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
