import Link from "next/link";
import { projects } from "@/content/projects";

export default function ProjectsPage() {
  return (
    <main>
      <h1 className="text-2xl font-bold">Projects</h1>
      <ul className="mt-6 space-y-4">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              className="group block rounded-lg border-2 border-neutral-300 p-4 transition duration-150 hover:-translate-y-0.5 hover:border-green-800 hover:bg-green-800/10 hover:shadow-md focus-visible:border-green-800 focus-visible:outline-none dark:border-neutral-700 dark:hover:border-green-700 dark:focus-visible:border-green-700"
            >
              <h2 className="text-lg font-semibold transition-colors group-hover:text-green-700 dark:group-hover:text-green-500">
                {p.title} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </h2>
              <p className="mt-1">{p.shortDescription}</p>
              <p className="mt-2 text-sm opacity-80">
                Status: {p.status} · Tech: {p.tech.join(", ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}