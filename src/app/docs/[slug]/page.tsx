import type { Metadata } from "next";
import { docs } from "@/data/docs";
import DocsArticleView from "@/components/views/DocsArticleView";

export function generateStaticParams() {
  return docs.map((d) => ({ slug: d.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <DocsArticleView slug={slug} />;
}
