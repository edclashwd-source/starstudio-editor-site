"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function AboutView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("about.title")}</h1></Reveal>
        <Reveal>
          <p className="lead" style={{ marginTop: "1.5rem" }}>
            O StarStudio Editor é uma ferramenta de desenvolvimento de jogos 2D diretamente pelo Android, criada por Gabriel. O projeto busca oferecer uma engine acessível e profissional na palma da mão, com ferramentas visuais, programação e inteligência artificial.
          </p>
          <p className="text-muted" style={{ marginTop: "1rem" }}>
            Referências de organização e apresentação: Godot, Unity e Unreal Engine, sem copiar suas identidades visuais.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
