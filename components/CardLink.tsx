import Link from "next/link";
import type { ReactNode } from "react";

type CardLinkProps = {
  href: string;
  title: string;
  children?: ReactNode;
  /** Heading level for the title: h2 on list pages, h3 when the cards sit under their own h2. */
  heading?: "h2" | "h3";
};

// A whole-card link with the site's accent hover style. Used by the projects and blog lists.
export function CardLink({ href, title, children, heading: Heading = "h2" }: CardLinkProps) {
  return (
    <Link
      href={href}
      className="group block h-full rounded-lg border-2 border-border p-4 transition duration-150 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 hover:shadow-md focus-visible:border-accent focus-visible:outline-none"
    >
      <Heading className="text-lg font-semibold transition-colors group-hover:text-accent-fg">
        {title}{" "}
        <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
          →
        </span>
      </Heading>
      {children}
    </Link>
  );
}
