import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import { SectionMenu } from "@/components/layout/SectionMenu";
import { profile } from "@/content/profile/profile";

export function SiteHeader() {
  return (
    <header className="border-brand-border bg-brand-background sticky top-0 z-40 border-b">
      <a
        href="#main"
        className="focus:bg-brand-deep-green sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <div className="shell flex h-[calc(var(--header-height)-1px)] items-center justify-between gap-6">
        <a
          href="#home"
          className="text-brand-deep-green flex min-h-11 items-center font-serif text-xl whitespace-nowrap sm:text-2xl"
        >
          {profile.fullName}
        </a>
        <div className="flex items-center gap-4 xl:gap-8">
          <DesktopNavigation />
          <SectionMenu />
        </div>
      </div>
    </header>
  );
}
