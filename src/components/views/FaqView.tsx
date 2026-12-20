"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

const faqs = [
  { q: "O que é o StarStudio Editor?", a: "Uma ferramenta para criar jogos 2D diretamente pelo Android." },
  { q: "É gratuito?", a: "Sim, o download é gratuito." },
];

export default function FaqView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("faq.title")}</h1></Reveal>
        {faqs.map((f, i) => (
          <Reveal key={i}>
            <div className="card" style={{ marginTop: "1.5rem" }}>
              <h2 className="h2">{f.q}</h2>
              <p className="text-muted">{f.a}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
