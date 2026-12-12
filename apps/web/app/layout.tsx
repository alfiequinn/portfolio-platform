import type { Metadata } from "next";
import { Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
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
  title: "Portfolio Platform",
  description: "Site to display my portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {/* One width for the whole site: nav and page content line up, and nothing jumps between pages. */}
        <header className="border-b border-border">
          <nav className="max-w-3xl mx-auto px-6 py-4 flex gap-6">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/projects">Projects</NavLink>
            <NavLink href="/blog">Blog</NavLink>
          </nav>
        </header>
        <div className="max-w-3xl mx-auto px-6 py-8">{children}</div>
      </body>
    </html>
  );
}
