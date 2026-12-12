"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// A nav link that highlights itself when you're on its page (or a page inside it, e.g. /blog/some-post).
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`underline-offset-8 decoration-2 transition-colors hover:text-accent-fg ${
        isActive ? "font-semibold text-accent-fg underline decoration-accent" : ""
      }`}
    >
      {children}
    </Link>
  );
}
