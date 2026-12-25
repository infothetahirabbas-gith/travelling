import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EDITORIAL_HUBS, EDITORIAL_SUBS, ARTICLE_PLACEMENT, articleHref } from "@/data/editorial";
import { blogPosts } from "@/data/articles";
import { ArticlePage } from "@/components/templates";

export function generateStaticParams() {
  return blogPosts
    .filter((g) => ARTICLE_PLACEMENT[g.slug])
    .map((g) => ({ slug: ARTICLE_PLACEMENT[g.slug].hub, sub: ARTICLE_PLACEMENT[g.slug].sub, article: g.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ article: string }> }): Promise<Metadata> {
  const { article } = await params;
  const post = blogPosts.find((g) => g.slug === article);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: articleHref(post.slug) } };
}

export default async function Page({ params }: { params: Promise<{ slug: string; sub: string; article: string }> }) {
  const { slug, sub, article } = await params;
  const post = blogPosts.find((g) => g.slug === article);
  const placement = ARTICLE_PLACEMENT[article];
  const hub = EDITORIAL_HUBS.find((h) => h.slug === slug);
  const subCat = EDITORIAL_SUBS.find((s) => s.slug === sub);
  if (!post || !placement || placement.hub !== slug || placement.sub !== sub || !hub || !subCat) notFound();
  const related = blogPosts
    .filter((g) => g.slug !== article)
    .slice(0, 3)
    .map((g) => ({ ...g, slug: articleHref(g.slug) }));
  return (
    <ArticlePage
      article={post}
      base={`/blog/${slug}/${sub}`}
      parentLabel={hub.title}
      parentHref={`/blog/${slug}`}
      categoryLabel={subCat.title}
      categoryHref={`/blog/${slug}/${sub}`}
      related={related}
    />
  );
}
