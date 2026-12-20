"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

const items = [
  { phase: "Fase 1", desc: "Editor básico e exportação" },
  { phase: "Fase 2", desc: "Inteligência artificial integrada" },
  { phase: "Fase 3", desc: "Multiplayer e colaboração" },
];

export default function RoadmapView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("roadmap.title")}</h1></Reveal>
        {items.map((it, i) => (
          <Reveal key={i}>
            <div className="card" style={{ marginTop: "1.5rem" }}>
              <h2 className="h2">{it.phase}</h2>
              <p className="text-muted">{it.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
