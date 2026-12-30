import { EnvelopeSimpleIcon, XLogoIcon } from "@phosphor-icons/react/dist/ssr";

import { closingCopy, contactDetails } from "@/content/profile/contact";
import { profile } from "@/content/profile/profile";

const icons = { "contact-email": EnvelopeSimpleIcon, "contact-x": XLogoIcon };

/** The final chapter: his quoted words, then how to reach him. */
export function ClosingSection() {
  // Only channels cleared for display; historical details are not recorded.
  const channels = contactDetails.filter(
    ({ verificationStatus }) =>
      verificationStatus === "verified" ||
      verificationStatus === "client_provided",
  );

  return (
    <section
      id="closing-contact"
      aria-labelledby="closing-contact-title"
      className="text-brand-charcoal flex grow flex-col justify-center bg-white py-8 *:w-full md:pt-6 md:pb-10"
    >
      <div className="shell grid w-full gap-y-8 md:grid-cols-[13fr_7fr] md:items-center md:gap-x-10 lg:gap-x-20">
        <div>
          <h2
            id="closing-contact-title"
            className="text-brand-muted-green text-sm font-medium tracking-[0.18em] uppercase md:text-[0.9375rem]"
          >
            {closingCopy.eyebrow}
          </h2>
          <figure className="mt-4">
            <blockquote className="text-brand-deep-green font-serif text-[clamp(2.5rem,5vw,5rem)] leading-[1.03] tracking-[-0.015em] text-balance">
              <p>“{profile.closingStatement.en}”</p>
            </blockquote>
            <figcaption className="mt-5">
              <p className="text-lg font-medium md:text-xl">
                — {profile.fullName}
              </p>
              <p className="text-brand-muted-green mt-1.5 text-sm md:text-base">
                {closingCopy.quoteContext}
              </p>
            </figcaption>
          </figure>
        </div>

        <div>
          <h3 className="text-brand-deep-green font-serif text-4xl leading-tight md:text-5xl">
            {closingCopy.contactHeading}
          </h3>
          <p className="mt-3 text-base md:text-lg">
            {closingCopy.contactIntro}
          </p>
          <ul role="list" className="border-brand-deep-green/25 mt-5 border-b">
            {channels.map((channel) => {
              const Icon = icons[channel.id as keyof typeof icons];
              const external = channel.href?.startsWith("https://");
              return (
                <li
                  key={channel.id}
                  className="border-brand-deep-green/25 border-t"
                >
                  <a
                    href={channel.href ?? undefined}
                    {...(external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="group focus-visible:outline-brand-deep-green grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 active:opacity-70"
                  >
                    <Icon
                      aria-hidden="true"
                      weight="light"
                      className="text-brand-deep-green mt-0.5 size-7"
                    />
                    <span>
                      <span className="text-brand-muted-green block text-xs font-medium tracking-[0.14em] uppercase md:text-sm">
                        {channel.label.en}
                      </span>
                      <span className="text-brand-deep-green mt-1.5 block text-lg [overflow-wrap:anywhere] underline-offset-4 group-hover:underline md:text-xl">
                        {channel.value}
                      </span>
                      {external && (
                        <span className="sr-only"> (opens in a new tab)</span>
                      )}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
