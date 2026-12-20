"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

const features = [
  { title: "Editor Visual", desc: "Crie cenas e personagens com ferramentas visuais." },
  { title: "Programação", desc: "Lógica com blocos e código." },
  { title: "IA", desc: "Gere assets e código com inteligência artificial." },
];

export default function FeaturesView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container">
        <Reveal><h1 className="h1">{t("features.title")}</h1></Reveal>
        <div style={{ marginTop: "2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {features.map((f, i) => (
            <Reveal key={i}>
              <div className="card">
                <h2 className="h2">{f.title}</h2>
                <p className="text-muted">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
