import type { Metadata } from "next";
import { Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { NavLink } from "@/components/NavLink";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AQ-Base",
  description: "Site to display my portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {/* One page width for the whole site (header and content line up). Text is kept readable separately with max-w-prose. */}
        <header className="border-b border-border">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
            {/* Site name doubles as the home link, so the nav doesn't need a separate "Home". */}
            <Link href="/" aria-label="AQ-Base home" className="group flex items-center gap-2 font-semibold">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-accent font-mono text-sm font-bold transition-colors group-hover:bg-accent/10"
              >
                A<span className="text-accent-fg">Q</span>
              </span>
              <span className="tracking-tight transition-colors group-hover:text-accent-fg">
                A<span className="text-accent-fg">Q</span>-Base
              </span>
            </Link>
            <span aria-hidden="true" className="text-xl font-light text-border select-none">
              |
            </span>
            <nav className="flex gap-6">
              <NavLink href="/projects">Projects</NavLink>
              <NavLink href="/blog">Blog</NavLink>
            </nav>
          </div>
        </header>
        <div className="max-w-5xl mx-auto px-6 py-8">{children}</div>
      </body>
    </html>
  );
}
