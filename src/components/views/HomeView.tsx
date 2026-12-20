"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";
import Link from "next/link";

export default function HomeView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center" }}>
        <Reveal><h1 className="h1">{t("home.title")}</h1></Reveal>
        <Reveal>
          <p className="lead" style={{ marginTop: "1.5rem", maxWidth: "700px", margin: "1.5rem auto 0" }}>
            {t("home.subtitle")}
          </p>
        </Reveal>
        <Reveal>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/download/" className="btn btn-primary">Download</Link>
            <Link href="/docs/" className="btn btn-secondary">Documentação</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
