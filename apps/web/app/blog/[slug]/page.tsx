import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllPostMeta, getPostSourceBySlug } from "../../../lib/blog";
import { MdxImage } from "@/components/MdxImage";
import { Figure } from "@/components/Figure";
import { ImageGrid } from "@/components/ImageGrid";
import rehypePrettyCode from "rehype-pretty-code";
import { BlogImage } from "@/components/BlogImage";
import { BackLink } from "@/components/BackLink";

export async function generateStaticParams() {
  const posts = await getAllPostMeta();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }>; }) {

  const { slug } = await params;

  let source: string;
  try {
    // try to get the blog by slug  (must be careful with unique slugs here)
    source = await getPostSourceBySlug(slug);
  } catch {
    // if the blog post cannot be found return 404
    notFound();
  }

  const { content, frontmatter } = await compileMDX<{
    title: string;
    date: string;
    tags?: string[];
    project?: string;
  }>({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [[rehypePrettyCode,{theme: "github-dark"}],]
      },
    },
    // this is for our image MDX to next image rendering <img> and <Figure> for use
    components: {
      img: (props) => <BlogImage {...props}/>,
      BlogImage,
      ImageGrid,
      Figure,
    },
  });

  return (
    <main className="mx-auto max-w-3xl">
      <BackLink href="/blog">All posts</BackLink>
      <h1 className="text-3xl">{frontmatter.title}</h1>
      <p className="mt-2 text-sm opacity-80">{frontmatter.date}</p>

      {/* Headings sit closer to their own section than to the one above (gap below < paragraph gap). */}
      <article className="prose dark:prose-invert max-w-none mt-8 prose-h2:mt-8 prose-h2:mb-3 prose-h3:mt-6 prose-h3:mb-2 [&>:first-child]:mt-0">
        {content}
      </article>
    </main>
  );
}