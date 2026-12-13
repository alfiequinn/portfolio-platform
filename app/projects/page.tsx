import { projects } from "@/content/projects";
import { CardLink } from "@/components/CardLink";

export default function ProjectsPage() {
  return (
    <main>
      <h1>Projects</h1>
      {/* Masonry-style columns: each card keeps its own height, so short cards don't stretch to match their neighbour */}
      <ul className="mt-6 gap-4 sm:columns-2">
        {projects.map((p) => (
          <li key={p.slug} className="mb-4 break-inside-avoid">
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
