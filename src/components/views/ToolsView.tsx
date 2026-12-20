"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";
import { tools } from "@/data/tools";

export default function ToolsView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container">
        <Reveal><h1 className="h1">{t("tools.title")}</h1></Reveal>
        <div style={{ marginTop: "2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {tools.map((tool, i) => (
            <Reveal key={i}>
              <div className="card">
                <h2 className="h2">{tool.name}</h2>
                <p className="text-muted">{tool.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
