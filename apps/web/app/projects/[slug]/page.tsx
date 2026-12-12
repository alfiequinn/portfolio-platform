import { notFound } from "next/navigation";
import { projects } from "../../../content/projects";
import { BackLink } from "@/components/BackLink";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    
    // promise to wait for params to resolve
    const { slug } = await params;
    
    // find project by slug (from params)
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        // if project not found, return 404
        notFound();
    }

        // render project details
    return (
        <main>
            <BackLink href="/projects">All projects</BackLink>
            <h1>{project.title}</h1>
            <p className="mt-4 max-w-prose">{project.shortDescription}</p>

            <section className="mt-6">
                <h2 className="font-semibold">Tech</h2>
                <ul className="list-disc ml-6 mt-2">
                    {project.tech.map((t) => (
                        <li key={t}>{t}</li>
                    ))}
                </ul>
            </section>

            <p className="mt-6 text-sm opacity-80">Status: {project.status}</p>
        </main>
    );
}