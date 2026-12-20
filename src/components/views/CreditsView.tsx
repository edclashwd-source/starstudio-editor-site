"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function CreditsView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("credits.title")}</h1></Reveal>
        <Reveal>
          <p className="lead" style={{ marginTop: "1.5rem" }}>
            Desenvolvido por Gabriel. Inspirado em Godot, Unity e Unreal Engine.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
