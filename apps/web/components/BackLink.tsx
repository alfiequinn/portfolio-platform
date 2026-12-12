import Link from "next/link";
import type { ReactNode } from "react";

// Links up to a parent list page (e.g. a post back to /blog).
// A real link rather than router.back(), so it still works when someone lands on the page directly.
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group mb-6 inline-flex items-center gap-1 text-sm opacity-80 transition hover:text-accent-fg hover:opacity-100"
    >
      <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
        ←
      </span>
      {children}
    </Link>
  );
}
