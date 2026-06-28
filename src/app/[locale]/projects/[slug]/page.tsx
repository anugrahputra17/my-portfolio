import { notFound } from "next/navigation";
import { getProject, getProjectSlugs } from "@/lib/content";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-32 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 transition-colors hover:text-emerald-400"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to home
        </Link>
      </div>

      <div className="glass-card rounded-2xl p-8">
        <div className="mb-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {project.meta.tags?.map((tag: string) => (
              <span
                key={tag}
                className="rounded-full bg-gray-800 px-3 py-1 font-mono text-xs text-gray-600 dark:text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            {project.meta.title}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{project.meta.description}</p>
          {project.meta.date && (
            <p className="mt-2 font-mono text-xs text-gray-500">
              {project.meta.date}
            </p>
          )}
        </div>

        <div className="prose prose-invert prose-emerald max-w-none">
          <MDXRemote source={project.content} />
        </div>
      </div>
    </div>
  );
}
