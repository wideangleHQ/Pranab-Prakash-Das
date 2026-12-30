import { getImageProps } from "next/image";

import AccordionGallery from "@/components/editorial/AccordionGallery";
import {
  administrativeExperienceCopy,
  publicRoles,
} from "@/content/career/public-roles";
import { mediaAssets } from "@/content/media/assets";
import { photographs } from "@/content/media/photographs";
import { formatPeriod } from "@/lib/content/selectors";

/** The gallery takes a plain URL, so this asks Next for the optimised ones. */
function photographFor(roleId: string) {
  const asset = mediaAssets.find(({ id }) => id === `${roleId}-photo`);
  const src = asset && photographs[asset.id];
  if (!src) return undefined;
  const alt = asset.alt.en;
  const sizes = "(min-width: 768px) 64vw, 150vw";
  const { props } = getImageProps({ src, alt, sizes });
  return { image: props.src, srcSet: props.srcSet, sizes, alt };
}

export function AdministrativeExperienceSection() {
  const { eyebrow, heading, intro } = administrativeExperienceCopy;

  // This section publishes the client's own wording ahead of verification.
  const items = publicRoles
    .filter(
      ({ verificationStatus }) =>
        verificationStatus === "verified" ||
        verificationStatus === "client_provided",
    )
    .map((role) => ({
      image: "",
      alt: "",
      year: formatPeriod(role.startDate, role.endDate),
      label: role.title.en,
      designation: role.designation.en,
      description: role.responsibilities.en,
      ...photographFor(role.id),
    }));

  return (
    <section
      id="administrative-experience"
      aria-labelledby="administrative-experience-title"
      className="section-y bg-white"
    >
      <div className="shell">
        <header className="editorial-grid items-end text-center lg:text-left">
          <div className="md:col-span-12 lg:col-span-6">
            <p className="reveal text-brand-muted-green text-xs font-medium tracking-[0.18em] uppercase [--enter-y:8px] md:text-sm">
              {eyebrow}
            </p>
            <h2
              id="administrative-experience-title"
              className="type-h2 reveal text-brand-deep-green mt-3 text-balance [--enter-y:14px]"
            >
              {heading}
            </h2>
          </div>
          <p className="type-lead reveal text-brand-charcoal mx-auto max-w-[52ch] [--enter-y:12px] md:col-span-12 lg:col-span-5 lg:col-start-8 lg:mx-0">
            {intro}
          </p>
        </header>

        <AccordionGallery
          className="mt-10 lg:mt-14"
          items={items}
          defaultIndex={0}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#ffffff"
          overlayColor="#0b0b0c"
          textColor="#ffffff"
          grayscale
          showLabels
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={0}
          stagger={0.06}
          // What one screen leaves after the heading, within readable limits.
          height="clamp(22rem, 100svh - 28rem, 36rem)"
          gap={10}
          radius={0}
          orientation="horizontal"
        />
      </div>
    </section>
  );
}
