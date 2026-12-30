import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

import background from "@/assets/Images/hero-section/background-hero.png";
import portrait from "@/assets/Images/hero-section/Pranab Prakash Das Potrait.png";
import { heroCopy, profile } from "@/content/profile/profile";

/*
 * Portrait screens stack the layers: name, portrait, copy, with the portrait
 * taking the height that is left. On `wide` screens it
 * leaves the flow and anchors bottom-left, and the text centres on the right.
 * Its offset keeps the cutout in front of the same person in the background
 * photograph (about 35% across), whose layer starts 5vw off-screen to match.
 */
export function HeroSection() {
  const [firstName, ...restOfName] = profile.fullName.split(" ");

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="wide:min-h-[calc(100svh-var(--header-height))] wide:[--name:clamp(3rem,min(max(7.6vw,14.2vw-5rem),23svh-3rem),12rem)] wide:[--portrait-w:min(62vw,max(24rem,(100svh-var(--header-height))*0.94))] wide:justify-center wide:py-6 relative isolate flex flex-col overflow-clip [--name:clamp(3.75rem,min(19vw,10svh),9rem)] [--portrait-w:clamp(17rem,100svh-var(--header-height)-1.84*var(--name)-19rem,44rem)]"
    >
      <div className="enter wide:bottom-0 wide:left-[-5vw] absolute inset-x-0 top-0 bottom-[28%] -z-10 [--enter-duration:var(--motion-immersive)]">
        <Image
          src={background}
          alt=""
          fill
          sizes="(orientation: landscape) 105vw, (min-width: 640px) 170vw, 250vw"
          loading="eager"
          placeholder="blur"
          className="wide:object-[39%_top] object-cover object-right-top"
        />
        {/* Light wash: page colour behind the text, photograph elsewhere. */}
        <div className="from-brand-background/90 via-brand-background/50 to-brand-background wide:from-brand-background wide:via-brand-background/85 wide:to-brand-background/20 wide:bg-linear-to-l wide:via-42% absolute inset-0 bg-linear-to-b via-45%" />
      </div>

      <div className="shell wide:pt-0 relative z-10 pt-6 text-right md:pt-10">
        <p className="enter text-brand-deep-green text-sm font-medium tracking-[0.18em] uppercase [--enter-delay:80ms] [--enter-y:10px] md:text-base">
          {heroCopy.eyebrow}
        </p>
        <h1
          id="home-title"
          className="enter text-brand-deep-green mt-3 font-serif text-(length:--name) leading-[0.92] [--enter-delay:120ms] [--enter-y:20px]"
        >
          <span className="block">{firstName} </span>
          <span className="block whitespace-nowrap">
            {restOfName.join(" ")}
          </span>
        </h1>
      </div>

      <div className="wide:absolute wide:bottom-0 wide:left-[max(0px,34vw-0.55*var(--portrait-w))] wide:m-0 wide:max-w-none relative mx-auto mt-2 w-(--portrait-w) max-w-full">
        <Image
          src={portrait}
          alt={heroCopy.portraitAlt}
          sizes="(orientation: landscape) 62vw, (min-width: 544px) 75vw, 90vw"
          preload
          className="enter h-auto w-full [--enter-delay:100ms] [--enter-duration:var(--motion-immersive)] [--enter-y:24px]"
        />
        <div
          aria-hidden
          className="from-brand-background via-brand-background/70 wide:-bottom-0.5 wide:h-1/3 wide:from-0% absolute inset-x-[-100vw] -bottom-24 h-[calc(40%+6rem)] bg-linear-to-t from-[6rem] to-transparent"
        />
      </div>

      <div className="shell wide:mt-6 wide:pb-0 relative z-10 -mt-16 pb-8 text-right [--enter-delay:260ms] [--enter-duration:var(--motion-moderate)] [--enter-y:10px] md:pb-12">
        <div className="enter wide:max-xl:max-w-[min(46vw,22rem)] ml-auto max-w-120">
          <p className="type-h3 text-brand-deep-green wide:text-[clamp(1.5rem,0.25rem+2.08vw,2.75rem)] text-balance [@media(max-height:30rem)]:text-2xl">
            {heroCopy.statement}
          </p>
          <p className="type-lead wide:text-[clamp(1rem,0.5rem+0.7vw,1.3125rem)] mt-4 [@media(max-height:30rem)]:mt-2 [@media(max-height:30rem)]:text-base">
            {heroCopy.introduction}
          </p>
          <a
            href="#beyond-position"
            className="group text-brand-deep-green mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium tracking-[0.16em] uppercase"
          >
            {heroCopy.scrollLabel}
            <ArrowDownIcon
              aria-hidden
              size="1.25rem"
              className="transition-transform duration-(--motion-standard) group-hover:translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
