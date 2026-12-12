import { getAllPostMeta } from "../../lib/blog";
import { CardLink } from "@/components/CardLink";

export default async function BlogPage() {
  const posts = await getAllPostMeta();

  return (
    <main>
      <h1>Dev Blog</h1>

      <ul className="mt-6 space-y-4">
        {posts.map((p) => (
          <li key={p.slug}>
            <CardLink href={`/blog/${p.slug}`} title={p.title}>
              <p className="mt-1 text-sm opacity-80">{p.date}</p>
              {p.tags?.length ? (
                <p className="mt-2 text-sm">Tags: {p.tags.join(", ")}</p>
              ) : null}
            </CardLink>
          </li>
        ))}
      </ul>
    </main>
  );
}
