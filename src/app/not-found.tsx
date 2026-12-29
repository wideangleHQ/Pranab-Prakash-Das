import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-medium text-[var(--color-muted-green)]">404</p>
      <h1 className="mt-2 font-serif text-4xl text-[var(--color-deep-green)]">
        Page not found
      </h1>
      <p className="mt-3 text-base text-[var(--color-charcoal)]">
        The requested page could not be found.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex w-fit items-center border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-deep-green)] transition-colors hover:bg-[var(--color-pale-green)]"
      >
        Return home
      </Link>
    </main>
  );
}
