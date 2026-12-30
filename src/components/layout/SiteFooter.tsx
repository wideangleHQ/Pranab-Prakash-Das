import Image from "next/image";

import landscape from "@/assets/Images/footer/footer-landscape.png";
import { profile } from "@/content/profile/profile";
import { sections } from "@/content/sections";

export function SiteFooter() {
  return (
    <footer className="bg-brand-dark-surface text-brand-pale-green relative isolate overflow-clip">
      <Image
        src={landscape}
        alt=""
        fill
        sizes="(min-width: 768px) 100vw, 200vw"
        className="-z-10 object-cover object-[36%_40%] opacity-25"
      />
      <div className="shell editorial-grid pt-12 pb-[calc(3rem+env(safe-area-inset-bottom))] md:pt-16">
        <div className="md:col-span-4">
          <p className="type-h4 text-white">{profile.fullName}</p>
          <p className="type-body mt-2">{profile.designation.en}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-8">
          <ul className="gap-x-8 min-[30rem]:columns-2">
            {sections.map(({ id, title }) => (
              <li key={id} className="break-inside-avoid">
                <a
                  href={`#${id}`}
                  className="type-body flex min-h-11 items-center leading-snug underline-offset-4 hover:underline"
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="type-caption border-t border-white/20 pt-6 md:col-span-12">
          © {new Date().getFullYear()} {profile.fullName}
        </p>
      </div>
    </footer>
  );
}
