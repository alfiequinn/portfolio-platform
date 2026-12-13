import Link from "next/link";
import { Roadmap } from "@/components/Roadmap";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <main>
      <h1 className="text-3xl font-bold">Alfie Quinn</h1>
      <p className="mt-4 max-w-prose">
        Graduate software engineering portfolio. I’m building this platform to
        showcase projects, document decisions, and demonstrate self-hosting and DevOps.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Projects</h2>
        {/* Driven by content/projects.ts, so new projects show up here automatically */}
        <ul className="mt-2 list-inside list-disc">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-accent-fg">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Roadmap</h2>
        <p className="mt-1 text-sm opacity-80">Where AQ-Base is right now.</p>
        <Roadmap />
      </section>
    </main>
  );
}
