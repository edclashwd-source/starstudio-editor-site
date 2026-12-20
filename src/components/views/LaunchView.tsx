"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function LaunchView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("launch.title")}</h1></Reveal>
        <Reveal>
          <p className="lead" style={{ marginTop: "1.5rem" }}>
            StarStudio Editor está disponível no Itch.io.
          </p>
          <a href="https://studiosurvive.itch.io/starstudio-editor" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: "1.5rem", display: "inline-block" }}>
            Acessar no Itch.io
          </a>
        </Reveal>
      </div>
    </section>
  );
}
