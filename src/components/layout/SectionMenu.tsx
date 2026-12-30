"use client";

import { useRef } from "react";

import { sections } from "@/content/sections";

/**
 * Navigation below `lg`; wider screens use the header links. The native modal
 * dialog supplies focus containment, Escape and focus return.
 */
export function SectionMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="border-brand-deep-green text-brand-deep-green hover:bg-brand-pale-green min-h-11 cursor-pointer border px-4 text-sm font-medium whitespace-nowrap transition-colors duration-(--motion-fast) lg:hidden"
      >
        Menu
      </button>

      <dialog
        ref={dialog}
        aria-label="All sections"
        onClick={(event) => {
          // The panel fills the dialog, so a direct hit is the backdrop.
          if (event.target === event.currentTarget) close();
        }}
        className="bg-brand-background text-brand-charcoal backdrop:bg-brand-dark-surface/60 m-0 ml-auto h-dvh max-h-none w-full max-w-none overscroll-contain sm:max-w-md"
      >
        <nav
          aria-label="All sections"
          className="min-h-full pr-(--page-gutter) pb-[calc(1.5rem+env(safe-area-inset-bottom))] pl-4 sm:pl-6"
        >
          <div className="bg-brand-background sticky top-0 flex h-(--header-height) items-center justify-end">
            <button
              type="button"
              onClick={close}
              className="border-brand-deep-green text-brand-deep-green hover:bg-brand-pale-green min-h-11 cursor-pointer border px-4 text-sm font-medium transition-colors duration-(--motion-fast)"
            >
              Close
            </button>
          </div>
          <ol>
            {sections.map(({ id, title }) => (
              <li key={id} className="border-brand-border border-t">
                <a
                  href={`#${id}`}
                  onClick={close}
                  className="text-brand-deep-green hover:text-brand-primary flex min-h-12 items-center py-2 font-serif text-xl leading-tight"
                >
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </dialog>
    </>
  );
}
