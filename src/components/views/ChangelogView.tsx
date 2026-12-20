"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

const entries = [
  { version: "0.1.0", date: "2026-12-15", changes: ["Lançamento inicial do site", "Documentação completa", "Página de download"] },
  { version: "0.0.9", date: "2026-12-10", changes: ["Melhorias no editor", "Correções de bugs"] },
];

export default function ChangelogView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("changelog.title")}</h1></Reveal>
        {entries.map((e) => (
          <Reveal key={e.version}>
            <div className="card" style={{ marginTop: "1.5rem" }}>
              <h2 className="h2">v{e.version}</h2>
              <p className="text-muted" style={{ fontSize: "0.875rem" }}>{e.date}</p>
              <ul style={{ marginTop: "0.75rem", paddingLeft: "1.25rem" }}>
                {e.changes.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
