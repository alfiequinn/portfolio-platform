import { projects } from "@/content/projects";
import { CardLink } from "@/components/CardLink";

export default function ProjectsPage() {
  return (
    <main>
      <h1>Projects</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug}>
            <CardLink href={`/projects/${p.slug}`} title={p.title}>
              <p className="mt-1">{p.shortDescription}</p>
              <p className="mt-2 text-sm opacity-80">
                Status: {p.status} · Tech: {p.tech.join(", ")}
              </p>
            </CardLink>
          </li>
        ))}
      </ul>
    </main>
  );
}
