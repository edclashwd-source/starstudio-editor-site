"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";
import { docs } from "@/data/docs";

export default function DocsArticleView({ slug }: { slug: string }) {
  const t = useT();
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) return <div>Not found</div>;
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{doc.title}</h1></Reveal>
        <Reveal>
          <div style={{ marginTop: "1.5rem" }} dangerouslySetInnerHTML={{ __html: doc.content }} />
        </Reveal>
      </div>
    </section>
  );
}
