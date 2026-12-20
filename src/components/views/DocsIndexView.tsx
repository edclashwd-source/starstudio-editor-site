"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";
import { docs } from "@/data/docs";
import Link from "next/link";

export default function DocsIndexView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container">
        <Reveal><h1 className="h1">{t("docs.title")}</h1></Reveal>
        <div style={{ marginTop: "2rem", display: "grid", gap: "1rem" }}>
          {docs.map((d) => (
            <Reveal key={d.slug}>
              <Link href={`/docs/${d.slug}/`} className="card" style={{ display: "block" }}>
                <h2 className="h2">{d.title}</h2>
                <p className="text-muted">{d.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
