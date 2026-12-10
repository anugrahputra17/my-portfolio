import fs from "fs";
import path from "path";

const contentDir = path.join(process.cwd(), "src", "content");

export type ContentMeta = {
  slug: string;
  title: string;
  description: string;
  date?: string;
  tags?: string[];
  role?: string;
  tools?: string[];
  image?: string;
};

export function getProjectSlugs(): string[] {
  const dir = path.join(contentDir, "projects");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getProjects(): ContentMeta[] {
  const slugs = getProjectSlugs();
  return slugs
    .map((slug) => getContentMeta("projects", slug))
    .filter((m): m is ContentMeta => m !== null)
    .sort(
      (a, b) =>
        new Date(b.date || "").getTime() - new Date(a.date || "").getTime()
    );
}

export function getProject(slug: string): {
  meta: ContentMeta;
  content: string;
} | null {
  return getContent("projects", slug);
}

export function getBlogSlugs(): string[] {
  const dir = path.join(contentDir, "blog");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getBlogPosts(): ContentMeta[] {
  const slugs = getBlogSlugs();
  return slugs
    .map((slug) => getContentMeta("blog", slug))
    .filter((m): m is ContentMeta => m !== null)
    .sort(
      (a, b) =>
        new Date(b.date || "").getTime() - new Date(a.date || "").getTime()
    );
}

export function getBlogPost(slug: string): {
  meta: ContentMeta;
  content: string;
} | null {
  return getContent("blog", slug);
}

function getContentMeta(
  type: "projects" | "blog",
  slug: string
): ContentMeta | null {
  try {
    const filePath = path.join(contentDir, type, `${slug}.mdx`);
    const raw = fs.readFileSync(filePath, "utf-8");
    const meta = parseFrontmatter(raw);
    return { slug, ...meta } as ContentMeta;
  } catch {
    return null;
  }
}

function getContent(
  type: "projects" | "blog",
  slug: string
): { meta: ContentMeta; content: string } | null {
  try {
    const filePath = path.join(contentDir, type, `${slug}.mdx`);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { meta, content } = parseFrontmatterWithContent(raw);
    return { meta: { slug, ...meta } as ContentMeta, content };
  } catch {
    return null;
  }
}

function parseFrontmatter(raw: string): Record<string, unknown> {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return {};
  const frontmatter = match[1];
  const result: Record<string, unknown> = {};
  for (const line of frontmatter.split("\n")) {
    const sepIndex = line.indexOf(":");
    if (sepIndex === -1) continue;
    const key = line.slice(0, sepIndex).trim();
    let value: unknown = line.slice(sepIndex + 1).trim();
    if (value === "true" || value === "false") {
      value = value === "true";
    } else if (
      typeof value === "string" &&
      value.startsWith("[") &&
      value.endsWith("]")
    ) {
      value = value
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/['"]/g, ""));
    } else if (typeof value === "string") {
      const quote = value[0];
      if ((quote === '"' || quote === "'") && value.endsWith(quote)) {
        value = value.slice(1, -1);
      }
    }
    result[key] = value;
  }
  return result;
}

function parseFrontmatterWithContent(raw: string): {
  meta: Record<string, unknown>;
  content: string;
} {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {}, content: raw };
  return {
    meta: parseFrontmatter(raw),
    content: match[2],
  };
}
