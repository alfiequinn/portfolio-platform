import { notFound } from "next/navigation";
import { projects } from "../../../content/projects";
import { BackLink } from "@/components/BackLink";
import { CardLink } from "@/components/CardLink";
import { getPostsForProject } from "@/lib/blog";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    
    // promise to wait for params to resolve
    const { slug } = await params;
    
    // find project by slug (from params)
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        // if project not found, return 404
        notFound();
    }

    // blog posts tagged with this project's slug, newest first
    const relatedPosts = await getPostsForProject(project.slug);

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

            {project.about?.length ? (
                <section className="mt-6">
                    <h2 className="font-semibold">About</h2>
                    <div className="mt-2 max-w-prose space-y-4 leading-relaxed">
                        {project.about.map((para, i) => (
                            <p key={i}>{para}</p>
                        ))}
                    </div>
                </section>
            ) : null}

            <p className="mt-6 text-sm opacity-80">Status: {project.status}</p>

            <section className="mt-10">
                <h2 className="text-xl font-semibold">Related posts</h2>
                {relatedPosts.length ? (
                    <ul className="mt-4 max-w-3xl space-y-4">
                        {relatedPosts.map((p) => (
                            <li key={p.slug}>
                                <CardLink href={`/blog/${p.slug}`} title={p.title} heading="h3">
                                    <p className="mt-1 text-sm opacity-80">{p.date}</p>
                                </CardLink>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="mt-2 text-sm opacity-80">No posts about this project yet.</p>
                )}
            </section>
        </main>
    );
}
