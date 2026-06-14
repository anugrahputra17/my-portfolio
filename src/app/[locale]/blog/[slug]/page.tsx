import { notFound } from "next/navigation";
import { getBlogPost } from "@/lib/content";
import { MDXRemote } from "next-mdx-remote/rsc";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-32 sm:px-6 lg:px-8">
      <div className="mb-8">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-emerald-400"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to home
        </a>
      </div>

      <div className="glass-card rounded-2xl p-8">
        <div className="mb-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {post.meta.tags?.map((tag: string) => (
              <span
                key={tag}
                className="rounded-full bg-gray-800 px-3 py-1 font-mono text-xs text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            {post.meta.title}
          </h1>
          <p className="mt-2 text-gray-400">{post.meta.description}</p>
          {post.meta.date && (
            <p className="mt-2 font-mono text-xs text-gray-500">
              {post.meta.date}
            </p>
          )}
        </div>

        <div className="prose prose-invert prose-emerald max-w-none">
          <MDXRemote source={post.content} />
        </div>
      </div>
    </div>
  );
}
